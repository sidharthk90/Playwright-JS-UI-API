const { LoginPage } = require('../pages/login');
const { DashboardPage } = require('../pages/dashboard');
const { PIMPage } = require('../pages/pimPage');
const { testUtils } = require('../utils/testUtils');

class POManager {
  constructor(page) {
    this.page = page;
  }

  getLoginPage() {
    return new LoginPage(this.page);
  }

  getDashboardPage() {
    return new DashboardPage(this.page);
  }

  getPimPage() {
    return new PIMPage(this.page);
  }

  getTestUtils() {
    return new testUtils(this.page);
  }
}

module.exports = { POManager };
