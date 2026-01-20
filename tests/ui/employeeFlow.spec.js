const { expect, test } = require('@playwright/test');
const { POManager } = require('../../managers/POManager');
const  dataset  = require('../../testData/loginData.json');

let page;
let poManager;
let login;
let dash;
let pimPage;
let utils;

test.beforeAll(async ({ browser }) => {

    page = await browser.newPage();
    poManager = new POManager(page);
    login = poManager.getLoginPage();
    dash = poManager.getDashboardPage();
    pimPage = poManager.getPimPage();
    utils = poManager.getTestUtils();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await login.login(dataset.username, dataset.password);
    await dash.waitForLeftMenu();
});


test.afterAll(async ({}) =>{
    await page.close();
});


test('Validate navigation to PIM screen', async ({}) => {
  expect.soft(await dash.isPIMBtnDisplayed()).toBeTruthy();
  await dash.navigateToPIM();
  await pimPage.waitForAddBtn();
  expect.soft(await pimPage.isPimHeaderDisplayed()).toBeTruthy();
});


test('Validate Add employee flow', async ({}) => {
  await pimPage.waitForAddBtn();
  await pimPage.clickAddBtn();
  await pimPage.addNewEmployee(utils.generateRandomString(5).toString(),utils.generateRandomString(5).toString(), utils.generateRandomNumber(5).toString());
  await pimPage.waitForEmpImageSection();
  expect.soft(await pimPage.verifyEmployeeCreated()).toBeTruthy();

});

test('Validate logout flow', async ({}) => {
  await dash.logout();
  await login.waitForLoginBtn();
  expect.soft(await login.isLoginBtnDisplayed()).toBeTruthy();
});