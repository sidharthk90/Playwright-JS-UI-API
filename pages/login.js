class LoginPage {

    constructor(page) {
      this.page = page;
      this.username = page.getByRole('textbox', { name: 'Username' });
      this.password = page.getByRole('textbox', { name: 'Password' });
      this.loginBtn = page.getByRole('button', { name: 'Login' });
    }
  
    async login(username, password) {
      await this.username.fill(username);
      await this.password.fill(password);
      await this.loginBtn.click();
    }

    async isUsernameDisplayed() {return await this.username.isVisible(); }
    async isPasswordDisplayed() {return await this.password.isVisible(); }
    async isLoginBtnDisplayed() {return await this.loginBtn.isVisible(); }

    async waitForLoginBtn() { await this.loginBtn.waitFor({ state: 'visible' }); }

  }
  
  module.exports = { LoginPage };
  