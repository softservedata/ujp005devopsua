import { test, expect, request } from '@playwright/test';

test('sign in API', async ({ request }) => {
  const response = await request.post('http://speak-ukrainian.eastus2.cloudapp.azure.com/dev/api/signin', {
      data: {
        email: 'cicada32073@mailshan.com',
        //password: 'Qwerty_1',
        password: process.env.API_PSWD || 'default_password',
      }
    });
  //
  // Check response.status
  console.log(`Server response: ${response.status()}`);
  expect(response).not.toBeNull();
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  //
  // Print accessToken
  const json = await response.json() as JSON;
  console.log(`\taccessToken = ${(json as any)["accessToken"]}\n`);
  console.log(JSON.stringify(json));
});
