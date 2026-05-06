import { Selector } from 'testcafe';

export class CartPage {
  constructor() {
    this.product = Selector('.product-box-add-to-cart-button').nth(0);
    this.cartLink = Selector('.cart-label');
  }
}