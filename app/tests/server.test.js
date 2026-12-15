const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

let server;
let baseUrl;

before(async () => {
    await new Promise(resolve => {
        server = app.listen(0, '127.0.0.1', resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise(resolve => server.close(resolve));
});

// Test 1: Homepage
test('Homepage returns status 200', async () => {
    const response = await fetch(baseUrl);

    assert.equal(response.status, 200);
});

// Test 2: Versie-informatie
test('Version endpoint returns deployment information', async () => {
    const response = await fetch(`${baseUrl}/api/info`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.ok(data.version);
    assert.ok(data.deployedAt);
});

// Test 3: Lege taak
test('Empty task returns status 400', async () => {
    const response = await fetch(`${baseUrl}/api/tasks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: '' })
    });

    assert.equal(response.status, 400);
});

// Test 4: Te lange taak
test('Task exceeding 255 characters returns status 400', async () => {
    const response = await fetch(`${baseUrl}/api/tasks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: 'a'.repeat(256) })
    });

    assert.equal(response.status, 400);
});