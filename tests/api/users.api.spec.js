// const { expect } = require('@playwright/test');
// const { test } = require('../../fixtures/apiFixture');
// const { UserService } = require('../../services/UserService');

// test('ReqRes API flow', async ({ api }) => {
//   // const userService = new UserService(api);

//   const loginRes = await userService.login({
//     email: 'eve.holt@reqres.in',
//     password: 'cityslicka'
//   });
//   expect(loginRes.status()).toBe(200);

//   const usersRes = await userService.getUsers(2);
//   expect(usersRes.status()).toBe(200);

//   const createRes = await userService.createUser({
//     name: 'Playwright',
//     job: 'Automation'
//   });
//   expect(createRes.status()).toBe(201);

//   const userId = (await createRes.json()).id;
//   const deleteRes = await userService.deleteUser(userId);
//   expect(deleteRes.status()).toBe(204);
// });
