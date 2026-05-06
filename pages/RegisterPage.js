import { Selector } from 'testcafe';

export class RegisterPage {
  constructor() {
    this.registerLink = Selector('.ico-register');
    this.gender = Selector('#gender-female');
    this.firstName = Selector('#FirstName');
    this.lastName = Selector('#LastName');
    this.email = Selector('#Email');
    this.password = Selector('#Password');
    this.confirmPassword = Selector('#ConfirmPassword');
    this.registerBtn = Selector('#register-button');
  }
}