import { test, expect, request } from '@playwright/test';

test('cities by API', async ({ request }) => {
  // To get all cities
  const response = await request.get('http://speak-ukrainian.eastus2.cloudapp.azure.com/dev/api/cities');
  //
  // Check response.status
  console.log(`Server response: ${response.status()}`);
  expect(response).not.toBeNull();
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  //
  // Print cities
  const json = await response.json() as any[];
  //
  console.log('\ncities:');
  for (const obj of json) {
    console.log(`\tid: ${obj.id} name: ${obj.name}`);
    //console.log("\t obj = " + (obj as JSON) + "  name = " + obj["name"]);
    //console.log("\t obj = " + obj + "  name = " + obj["name"]);
  }
  //
  console.log('\ncities:');
  for (const obj of json) {
    console.log(JSON.stringify(obj));
  }
  //
  // Check the contents of a JSON object
  expect(json).toContainEqual({ id: 2, name: 'Харків', latitude: 49.9935, longitude: 36.2304 });
  expect(json).toEqual(expect.arrayContaining([{ id: 2, name: 'Харків', latitude: 49.9935, longitude: 36.2304 }]));
  //
  expect(json).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ name: 'Харків' })
    ])
  );
})
