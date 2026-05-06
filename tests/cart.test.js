import { CartPage } from '../pages/CartPage';

fixture('Cart Test')
  .page('https://demowebshop.tricentis.com/');

test('Add to Cart', async t => {
  const cart = new CartPage();

  await t
    .click(cart.product)
    .click(cart.cartLink);
});