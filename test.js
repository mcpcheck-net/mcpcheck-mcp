// Smoke test: starts the server over stdio, lists tools, runs both against the live site.
import assert from 'node:assert';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const c = new Client({ name: 'test', version: '1' });
await c.connect(new StdioClientTransport({ command: process.execPath, args: ['index.js'] }));
assert.deepEqual((await c.listTools()).tools.map((t) => t.name).sort(), ['check_mcp_server', 'search_mcp_servers']);
const hits = JSON.parse((await c.callTool({ name: 'search_mcp_servers', arguments: { query: 'post messages to slack' } })).content[0].text);
assert.ok(hits.results.length > 0);
const rep = JSON.parse((await c.callTool({ name: 'check_mcp_server', arguments: { server: 'io.github.CloudCorpRecords/repoport' } })).content[0].text);
assert.ok(rep.checks.length > 3 && rep.install.length > 0);
const miss = JSON.parse((await c.callTool({ name: 'check_mcp_server', arguments: { server: 'zzzz-does-not-exist' } })).content[0].text);
assert.ok(miss.notFound && !miss.checks && miss.closest.length > 0); // never passes off a guess as the report
console.log('ok', hits.results[0].slug, rep.healthScore);
await c.close();
