import { Selector } from 'testcafe';

export class LoginPage {
  constructor() {
    this.loginLink = Selector('.ico-login');
    this.email = Selector('#Email');
    this.password = Selector('#Password');
    this.loginBtn = Selector('input[value="Log in"]');
  }
}