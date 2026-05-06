import { RegisterPage } from '../pages/RegisterPage';

fixture('Register Test')
  .page('https://demowebshop.tricentis.com/');

test('Register User', async t => {
  const reg = new RegisterPage();

  await t
    .click(reg.registerLink)
    .click(reg.gender)
    .typeText(reg.firstName, 'Test')
    .typeText(reg.lastName, 'User')
    .typeText(reg.email, 'newuser123@gmail.com')
    .typeText(reg.password, '123456')
    .typeText(reg.confirmPassword, '123456')
    .click(reg.registerBtn);
});