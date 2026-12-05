import { readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import { parse } from 'yaml';
import { collectFiles, zipFiles, artifact } from './lib/package.mjs';
import { sha256 } from './lib/fetch-source.mjs';
import { concepts } from './lib/knowledge.mjs';
import { readerInstallerName } from './lib/reader-installer.mjs';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const policy = parse(await readFile('automation/policy.yaml', 'utf8'));
const sourceCommit = execFileSync('git', ['rev-parse','HEAD'], { encoding: 'utf8' }).trim();
const dirty = Boolean(execFileSync('git', ['status','--porcelain'], { encoding: 'utf8' }).trim());
const readerFiles = await collectFiles('skills/reader');
if (Object.keys(readerFiles).some(p => !p.startsWith('ietf-si-reader-'))) throw new Error('Unexpected consumer skill path');
const selected = (await concepts()).filter(r => policy.release.publicKnowledgeDirectories.includes(r.id.split('/')[0]));
const knowledgeFiles = {};
for (const folder of policy.release.publicKnowledgeDirectories) {
  if (!['policy','ietf','mappings'].includes(folder)) throw new Error(`Unsupported public knowledge directory: ${folder}`);
  Object.assign(knowledgeFiles, await collectFiles(`knowledge/${folder}`, folder));
}
knowledgeFiles['index.md'] = Buffer.from('---\nokf_version: "0.3"\ntitle: ietf.si research preview\ndescription: Unpublished research drafts for local review; not an approved public release.\n---\n\n# Research preview\n\n' + policy.release.publicKnowledgeDirectories.map(f => `- [${f}](${f}/index.md)`).join('\n') + '\n');
const website = await collectFiles('dist', '', ['.nojekyll']);
const snapshot = sha256(Buffer.concat(Object.entries({ ...Object.fromEntries(Object.entries(website).map(([k,v]) => [`website/${k}`,v])), ...Object.fromEntries(Object.entries(readerFiles).map(([k,v]) => [`reader/${k}`,v])), ...Object.fromEntries(Object.entries(knowledgeFiles).map(([k,v]) => [`knowledge/${k}`,v])) }).sort(([a],[b]) => a.localeCompare(b)).flatMap(([k,v]) => [Buffer.from(k + '\0'), Buffer.from(sha256(v))])));
const releaseId = `0.1.0-preview-${sourceCommit.slice(0,7)}-${snapshot.slice(0,12)}`;
const generatedAt = new Date().toISOString();
const notice = Buffer.from(`ietf.si preview ${releaseId}\nSource commit: ${sourceCommit}\nDirty working tree: ${dirty}\nPublication status: preview, not approved for automatic publication.\nLicenses have not been selected; no reuse license is granted by this preview.\nThird-party documents are linked, not included.\n`);
readerFiles['NOTICE.txt'] = notice;
knowledgeFiles['NOTICE.txt'] = notice;
const resources = { schemaVersion: 1, releaseId, sourceCommit, dirty, status: 'preview', generatedAt,
  resources: selected.map(({ id, data }) => ({ id, path: `knowledge/${id}.md`, title: data.title, description: data.description, type: data.type,
    status: data['x-ietf-si-publication-status'] || data.status, asOf: data['x-ietf-si-as-of'],
    staleAfter: data.stale_after || null, stale: data.stale_after ? Date.now() >= Date.parse(data.stale_after) : null,
    relationship: data['x-ietf-si-relationship'] || null, sources: data.sources })) };
const outputs = {
  'website.zip': zipFiles(website),
  'reader-skills.zip': zipFiles(readerFiles),
  [readerInstallerName]: website[readerInstallerName],
  'knowledge.zip': zipFiles(knowledgeFiles),
  'resources.json': Buffer.from(JSON.stringify(resources, null, 2) + '\n')
};
const manifest = { schemaVersion: 1, releaseId, status: 'preview', sourceCommit, dirty, generatedAt,
  licenses: { skills: null, knowledge: null }, artifacts: Object.entries(outputs).map(([p,b]) => artifact(p,b)) };
const validate = new Ajv().compile(JSON.parse(await readFile('automation/release-manifest.schema.json', 'utf8')));
if (!validate(manifest)) throw new Error(JSON.stringify(validate.errors));
await rm('release', { recursive: true, force: true });
await mkdir('release/knowledge', { recursive: true });
for (const [path,bytes] of Object.entries(outputs)) await writeFile(`release/${path}`, bytes);
// Provide readable local resources alongside the archives for preview-index consumers.
for (const [path,bytes] of Object.entries(knowledgeFiles)) {
  const dir = path.includes('/') ? path.slice(0,path.lastIndexOf('/')) : '';
  await mkdir(`release/knowledge/${dir}`, { recursive: true });
  await writeFile(`release/knowledge/${path}`, bytes);
}
await writeFile('release/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`Prepared ${releaseId}; status=preview, dirty=${dirty}; no files published.`);
