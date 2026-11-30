const { test, describe, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

describe('API Endpoints', () => {
    let server;
    let baseUrl;

    before(() => {
        server = app.listen(0);
        baseUrl = `http://localhost:${server.address().port}`;
    });

    after(() => server.close());

    test('GET /health returns 200 OK', async () => {
        const res = await fetch(`${baseUrl}/health`);
        const data = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(data.status, 'OK');
    });

    test('GET /api/tasks returns task list', async () => {
        const res = await fetch(`${baseUrl}/api/tasks`);
        const data = await res.json();
        assert.strictEqual(res.status, 200);
        assert.ok(Array.isArray(data));
    });
});