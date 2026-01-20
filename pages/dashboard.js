class DashboardPage {

  constructor(page) {
    this.page = page;
    this.dashboardHeader = page.locator('div.oxd-topbar-header-title:visible');
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    // this.profileMenu = page.getByRole('img', { name: 'profile picture' });
    this.profileMenu = page.locator('span.oxd-userdropdown-tab:visible');
    this.logoutBtn = page.getByText('Logout');
    this.leftMenu = page.locator("//ul[@class='oxd-main-menu']");
  }

  async isDashboardDisplayed() {return await this.dashboardHeader.isVisible();}
  async isPIMBtnDisplayed() {return await this.pimMenu.isVisible();}
  
  async navigateToPIM() {
    await this.pimMenu.click();
  }
  
  async logout() {
    await this.profileMenu.click();
    await this.logoutBtn.click();
  }

  async waitForProfileMenu() { await this.profileMenu.waitFor({ state: 'visible' }); }
  async waitForLeftMenu() { await this.leftMenu.waitFor({ state: 'visible' }); }
}

module.exports = { DashboardPage };
