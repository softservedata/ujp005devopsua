import { test, expect, request } from '@playwright/test';

// GitHub credentials
const REPO = 'test-repo';
const USER = 'softservedata';
//
// New issue
const NEW_ISSUE = {
    title: '[issue] report 1',
    body: 'issue description 1',
};
const ID_ISSUE = 1;

test('create new issue', async ({ request }) => {
    // Create new issue
    const response = await request.post(`/repos/${USER}/${REPO}/issues`, {
        data: NEW_ISSUE,
    });
    //
    // Check response
    console.log(`\tcreate new issue, response: ${response.status()}`);
    expect(response).not.toBeNull();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
});

test('read created issue', async ({ request }) => {
    // Wait 2 seconds by JavaScript
    // var start = new Date().getTime();
    // console.log(`Wait 5 seconds, start = ${start}`);
    // while (new Date().getTime() < start + 2000);
    //
    // Get created issues
    const response  = await request.get(`/repos/${USER}/${REPO}/issues`);
    //
    // Check responses
    console.log(`\tget issues, response: ${response.status()}`);
    expect(response).not.toBeNull();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    //
    console.log(`issues: ${JSON.stringify(await response.json() as JSON)}`);
    expect(await response.json()).toContainEqual(
        expect.objectContaining(NEW_ISSUE)
    );
});

test('get issues by id', async ({ request }) => {
    // Get issue by id
    const response = await request.get(`/repos/${USER}/${REPO}/issues/${ID_ISSUE}`);
    //
    // Check response
    console.log(`\tget issue, response: ${response.status()}`);
    expect(response).not.toBeNull();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(`issues: ${JSON.stringify(await response.json() as JSON)}`);
});

test('update issues', async ({ request }) => {
    // Update issue by id
    const response = await request.patch(`/repos/${USER}/${REPO}/issues/${ID_ISSUE}`, {
        headers: {
            'Content-Type': 'application/json',
            'accept': '*/*'
        },
        data: {
            title: '[Feature] request 11',
        }
    });
    //
    // Check response
    console.log(`\tupdate issues, response: ${response.status()}`);
    expect(response).not.toBeNull();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(`issues: ${JSON.stringify(await response.json() as JSON)}`);
});

test('delete repository', async ({ request }) => {
    // Delete repository
    const response = await request.delete(`/repos/${USER}/${REPO}`);
    //
    // Check response
    console.log(`\tdelete repository, response: ${response.status()}`);
    expect(response).not.toBeNull();
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(204);
});
