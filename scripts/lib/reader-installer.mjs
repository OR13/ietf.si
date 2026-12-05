import { readFile, readdir, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { collectFiles, zipFiles } from './package.mjs';

export const readerInstallerName = 'install-reader-skills.sh';

export async function buildReaderInstaller(directory) {
  const { outputFiles, metafile } = await build({
    entryPoints: ['mcp/server.cjs'],
    outfile: 'index.cjs',
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'cjs',
    write: false,
    metafile: true
  });
  const files = {
    'server/index.cjs': outputFiles[0].contents,
    ...await collectFiles('skills/reader', 'skills')
  };

  const dependencies = new Set(Object.keys(metafile.inputs).flatMap(path => {
    const match = path.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    return match ? [match[1]] : [];
  }));
  for (const name of dependencies) {
    const root = 'node_modules/' + name;
    const notices = (await readdir(root)).filter(file => /^(licen[cs]e|notice)(\.|$)/i.test(file));
    if (!notices.length) throw new Error(`Missing license notice for bundled dependency: ${name}`);
    for (const file of notices) files[`licenses/${name}/${file}`] = await readFile(root + '/' + file);
  }

  const payload = Buffer.from(zipFiles(files)).toString('base64').match(/.{1,76}/g).join('\n');
  const installer = await readFile('mcp/install.sh', 'utf8');
  await writeFile(directory + '/' + readerInstallerName, installer.replace('{{payload}}', payload));
}
