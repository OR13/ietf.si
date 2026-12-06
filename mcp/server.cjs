const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { McpServer } = require('@modelcontextprotocol/server');
const { serveStdio } = require('@modelcontextprotocol/server/stdio');
const { loadSkills } = require('@modelcontextprotocol/server/ext/skills/node');
const { z } = require('zod');

async function main() {
  const skillDirectory = join(__dirname, '../skills/reader');
  const catalog = await loadSkills(skillDirectory, { strict: true });
  serveStdio(() => {
    const server = new McpServer({ name: 'ietf-si-reader', version: '0.1.0' });
    catalog.attach(server);

    // Clients that only expose MCP tools can still retrieve the reader workflows.
    const names = catalog.entries.map(({ frontmatter }) => frontmatter.name);
    server.registerTool('get_reader_skill', {
      description: 'Read an ietf.si workflow for tracing U.S. AI policy, explaining Internet standards, or connecting the two.',
      inputSchema: z.object({ name: z.enum(names) }),
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
    }, async ({ name }) => {
      const text = await readFile(join(skillDirectory, name, 'SKILL.md'), 'utf8');
      return { content: [{ type: 'text', text }] };
    });
    return server;
  });
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
