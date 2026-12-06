import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { SkillsClient } from '@modelcontextprotocol/client/ext/skills';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const server = resolve('mcp/server.cjs');
const expected = (await readdir('skills/reader')).sort();
const skillText = name => readFile(`skills/reader/${name}/SKILL.md`, 'utf8');

test('public setup points to reviewed source and mounts only via MCPFS', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  assert.match(html, /mcpfs-fusefs mount stdio:\/\/ "\$mount_dir" -- node \.\/mcp\/server\.cjs/);
  assert.match(html, /npm ci --omit=dev --ignore-scripts<\/code>/);
  assert.match(html, /github\.com\/OR13\/ietf\.si\/blob\/main\/mcp\/server\.cjs/);
  assert.doesNotMatch(html, /install-reader-skills\.sh|READER_PAYLOAD|curl[^<]+\|\s*bash/);
  assert(!(await readdir('dist')).includes('install-reader-skills.sh'));
});

test('production-only npm install includes the reader runtime, not the build tooling', async () => {
  const { packages } = JSON.parse(await readFile('package-lock.json', 'utf8'));
  for (const name of ['@modelcontextprotocol/server', '@modelcontextprotocol/core', 'zod']) {
    assert(packages[`node_modules/${name}`]);
    assert.notEqual(packages[`node_modules/${name}`].dev, true);
  }
  assert.equal(packages['node_modules/@napi-rs/canvas'].dev, true);
});

test('MCPFS server serves only the three verified reader skills', async () => {
  const identity = { name: 'ietf-si-mcpfs-test', version: '1.0.0' };
  const modern = new Client(identity, { versionNegotiation: { mode: { pin: '2026-07-28' } } });
  const legacy = new Client(identity);
  const transport = () => new StdioClientTransport({ command: process.execPath, args: [server] });
  try {
    await modern.connect(transport());
    await legacy.connect(transport());
    const skillClient = new SkillsClient(modern);
    const { skills } = await skillClient.list();
    assert.deepEqual(skills.map(({ frontmatter }) => frontmatter.name).sort(), expected);
    for (const skill of skills) {
      const name = skill.frontmatter.name;
      const markdown = await skillText(name);
      const file = await skillClient.read(skill);
      assert(file.verified);
      assert.equal(file.text, markdown);
      const result = await legacy.callTool({
        name: 'get_reader_skill',
        arguments: { name }
      });
      assert.equal(result.content[0].text, markdown);
    }
  } finally {
    await Promise.all([modern.close(), legacy.close()]);
  }
});
