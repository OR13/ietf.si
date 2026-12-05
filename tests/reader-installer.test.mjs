import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { SkillsClient } from '@modelcontextprotocol/client/ext/skills';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const installer = resolve('dist/install-reader-skills.sh');
const expected = (await readdir('skills/reader')).sort();
const skillText = name => readFile(`skills/reader/${name}/SKILL.md`, 'utf8');

test('piped Bash installer sets up both platforms and preserves user edits', async () => {
  const script = await readFile(installer);
  const cwd = await mkdtemp(join(tmpdir(), 'ietf-si project '));
  try {
    const install = () => spawnSync('bash', [], { cwd, input: script, encoding: 'utf8' });
    for (let run = 0; run < 2; run++) {
      const result = install();
      assert.equal(result.status, 0, result.stderr);
    }
    for (const agent of ['.agents', '.claude']) {
      const directory = join(cwd, agent, 'skills');
      assert.deepEqual((await readdir(directory)).sort(), expected);
      for (const name of expected) {
        assert.equal(await readFile(join(directory, name, 'SKILL.md'), 'utf8'), await skillText(name));
      }
    }
    const customized = join(cwd, '.claude', 'skills', expected[0], 'SKILL.md');
    await writeFile(customized, 'Local edit');
    assert.notEqual(install().status, 0);
    assert.equal(await readFile(customized, 'utf8'), 'Local edit');
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('installer serves verified skills over modern MCP and supports legacy tool calls', async () => {
  const identity = { name: 'ietf-si-installer-test', version: '1.0.0' };
  const modern = new Client(identity, { versionNegotiation: { mode: { pin: '2026-07-28' } } });
  const legacy = new Client(identity);
  const transport = () => new StdioClientTransport({ command: 'bash', args: [installer, '--serve'] });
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
