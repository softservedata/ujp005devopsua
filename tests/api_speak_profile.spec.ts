import { test, expect, request, APIRequestContext } from '@playwright/test';

let userId: string;
let accessToken: string;
let userProfile: JSON;
const baseUrl = 'http://speak-ukrainian.eastus2.cloudapp.azure.com/dev';

test.beforeEach(async ({ request }) => {
  console.log('\tbeforeEach...');
  //
  // Sign in
  let endPoint = baseUrl + '/api/signin';
  let response = await request.post(endPoint, {
    data: {
      email: 'cicada32073@mailshan.com',
      password: process.env.API_PSWD || 'default_password',
    }
  });
  //
  // Save user data
  const json = await response.json() as JSON;
  userId = (json as any)["id"];
  accessToken = (json as any)["accessToken"];
  console.log(`\tuserId: ${userId}`);
  console.log(`\taccessToken: ${accessToken}`);
  //
  // Get user profile
  endPoint = baseUrl + '/api/user/' + userId;
  response = await request.get(endPoint, {
    headers: {
      'Authorization': 'Bearer ' + accessToken,
      'Content-Type': 'application/json',
      'accept': '*/*'
    },
  });
  //
  // Save user profile
  userProfile = await response.json() as JSON;
  console.log(`userProfile: ${userProfile}`);
  //console.log('userProfile: ' + JSON.stringify(userProfile));
});

async function updateUserProfile(request: APIRequestContext): Promise<string> {
  // Generate two random digits
  const randomNumber = Math.floor(Math.random() * 90) + 10;
  console.log(`\trandomNumber: ${randomNumber}`);
  //
  // Update phone number
  const phoneNumber = (userProfile as any)["phone"] as string;
  const newPhoneNumber = phoneNumber.substring(0, phoneNumber.length - 2) + randomNumber;
  //
  // Preparing a new profile object
  //const newUserProfile = { ...userProfile, phone: newPhoneNumber };
  //console.log('userProfile: ' + JSON.stringify(userProfile));
  //const newUserProfile = (JSON.stringify(userProfile) as string).toString();
  const newUserProfile = {
        "id": (userProfile as any)["id"],
        "email": (userProfile as any)["email"],
        "firstName": (userProfile as any)["firstName"],
        "lastName": (userProfile as any)["lastName"],
        "phone": newPhoneNumber,
        "urlLogo": (userProfile as any)["urlLogo"],
        "status": (userProfile as any)["status"],
        "roleName": (userProfile as any)["roleName"]
      };
  console.log('newUserProfile: ' + JSON.stringify(newUserProfile));
  //
  // Update userProfile
  const endPoint = baseUrl + '/api/user/' + userId;
  const response = await request.put(endPoint, {
    headers: {
      'Authorization': 'Bearer ' + accessToken,
      'Content-Type': 'application/json',
      'accept': '*/*'
    },
      //data: userProfile,
      //data: JSON.stringify(userProfile)
      data: newUserProfile
      // data: {
      //   "id": 1144,
      //   "email": "cicada32073@mailshan.com",
      //   "firstName": "Qwerty",
      //   "lastName": "Qwerty",
      //   "phone": "380671234565",
      //   "urlLogo": null,
      //   "status": "true",
      //   "roleName": "ROLE_USER"
      // }
  });
  //
  // Check response
  console.log(`\nUpdate userProfile, response: ${response.status()}`);
  expect(response).not.toBeNull();
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  //
  const updatedUserProfile = await response.json() as JSON;
  console.log(`updatedUserProfile: ${JSON.stringify(updatedUserProfile)}`);
  //
  // Check phone number
  const updatedPhoneNumber = (updatedUserProfile as any)["phone"];
  expect(updatedPhoneNumber).toBe(newPhoneNumber);
  //
  return newPhoneNumber;
}

test('update phone number, check by API', async ({ request }) => {
  // Update userProfile
  const newPhoneNumber: string = await updateUserProfile(request);
  //
  // Get new user profile by API
  const endPoint = baseUrl + '/api/user/' + userId;
  const response = await request.get(endPoint, {
    headers: {
      'Authorization': 'Bearer ' + accessToken,
      'Content-Type': 'application/json',
      'accept': '*/*'
    },
  });
  //
  // Check response
  console.log(`\nGet new user profile, response: ${response.status()}`);
  expect(response).not.toBeNull();
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  //
  const updatedUser = await response.json() as JSON;
  console.log(`updatedUser: ${JSON.stringify(updatedUser)}`);
  //
  // Check phone number
  const currentPhoneNumber = (updatedUser as any)["phone"];
  expect(currentPhoneNumber).toBe(newPhoneNumber);
});

test('update phone number, check by UI', async ({ page, request }) => {
  // Update userProfile
  const newPhoneNumber: string = await updateUserProfile(request);
  // Get new phone number by UI
  //
  // Go to the main page speak Ukrainian
  await page.goto('http://speak-ukrainian.eastus2.cloudapp.azure.com/dev/');
  await page.waitForTimeout(1000); // For presentation
  //
  // Open caret down
  await page.locator('div.user-profile span.anticon.anticon-caret-down').click();
  await page.waitForTimeout(1000); // For presentation
  //
  // Open login form
  await page.getByText('Увійти').click();
  await page.waitForTimeout(1000); // For presentation
  //
  // Fill email
  await page.getByRole('textbox', { name: 'Емейл:' }).click();
  await page.getByRole('textbox', { name: 'Емейл:' }).fill('cicada32073@mailshan.com');
  await page.waitForTimeout(1000); // For presentation
  //
  // Fill password
  await page.getByRole('textbox', { name: 'Пароль:' }).click();
  await page.getByRole('textbox', { name: 'Пароль:' }).fill('Qwerty_1');
  await page.waitForTimeout(1000); // For presentation
  //
  // Click login button
  await page.getByRole('button', { name: 'Увійти' }).click();
  await page.waitForTimeout(1000); // For presentation
  //
  // Get avatar web element
  let avatarIcon = await page.locator('div.user-profile > span.ant-avatar-icon').getAttribute('class');
  await page.waitForTimeout(1000); // For presentation
  //
  // Checking avatar status avatarIfLogin
  expect(avatarIcon).toContain('avatarIfLogin');
  await page.waitForTimeout(1000); // For presentation
  //
  // Open caret down
  await page.locator('div.user-profile span.anticon.anticon-caret-down').click();
  await page.waitForTimeout(1000); // For presentation
  //
  // Click profile button
  await page.getByRole('link', { name: 'Особистий кабінет' }).click();
  await page.waitForTimeout(1000); // For presentation
  //
  // Get phone number web element
  let phoneNumber = await page.locator('div.user-phone-data').textContent();
  await page.waitForTimeout(1000); // For presentation
  console.log(`\tphoneNumber: ${phoneNumber}`);
  //
  // Check phone number
  expect(phoneNumber).toBe(newPhoneNumber);
  await page.waitForTimeout(1000); // For presentation
});
