import { LoginPage } from '../pages/LoginPage';
import data from '../utils/testData';

fixture('Login Test')
  .page('https://demowebshop.tricentis.com/');

test('Valid Login', async t => {
  const login = new LoginPage();

  await t
    .click(login.loginLink)
    .typeText(login.email, data.user.email)
    .typeText(login.password, data.user.password)
    .click(login.loginBtn);
});