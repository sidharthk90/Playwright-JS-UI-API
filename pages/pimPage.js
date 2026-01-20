class PIMPage {

  constructor(page) {
    this.page = page;
    this.pimHeader = page.locator('div').filter({ hasText: 'PIM' }).first();
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.middleName = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.empId = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
    this.empImageSection = page.locator('div.orangehrm-edit-employee-imagesection');
  }

  async isAddBtnDisplayed() {return await this.addBtn.isVisible();}
  async isPimHeaderDisplayed() {return await this.pimHeader.isVisible();}

  async clickAddBtn() {await this.addBtn.click();}

  async addNewEmployee(first, last, empCode) {
    await this.firstName.waitFor({ state: 'visible' });
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.empId.fill(empCode);
    await this.saveBtn.waitFor({ state: 'visible' });
    await this.saveBtn.click();
  }

  async verifyEmployeeCreated() {
    return await this.empImageSection.isVisible();
  }

  async waitForAddBtn() { await this.addBtn.waitFor({ state: 'visible' }); }
  // async waitForFirstNameField() { await this.firstName.waitFor({ state: 'visible' }); }
  async waitForPimHeader() { await this.pimHeader.waitFor({ state: 'visible' }); }
  async waitForEmpImageSection() { await this.empImageSection.waitFor({ state: 'visible' }); }

}

module.exports = { PIMPage };
