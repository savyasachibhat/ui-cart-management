import { TestBed } from '@angular/core/testing';
import { CartStore } from './cart.store';

describe('CartStore', () => {
  let store: CartStore;

  beforeEach(() => {
    localStorage.clear();
    store = TestBed.inject(CartStore);
    store.clearCart();
  });

  afterEach(() => localStorage.clear());

  it('starts empty', () => {
    expect(store.isEmpty()).toBe(true);
    expect(store.itemCount()).toBe(0);
    expect(store.subtotalInPaise()).toBe(0);
  });

  it('adding an item increases the item count and resolves its product details', () => {
    store.addItem('garam-masala');

    expect(store.itemCount()).toBe(1);
    expect(store.lineItems()[0].product.name).toBe('Garam Masala');
    expect(store.isEmpty()).toBe(false);
  });

  it('adding the same product twice increases its quantity instead of creating a second row', () => {
    store.addItem('garam-masala');
    store.addItem('garam-masala');

    expect(store.items().length).toBe(1);
    expect(store.itemCount()).toBe(2);
  });

  it('subtotal is the sum of each line item, not just unit prices', () => {
    store.addItem('garam-masala', 2); // 199 each -> 398
    store.addItem('chivda', 1); // 129

    expect(store.subtotalInPaise()).toBe(19900 * 2 + 12900);
  });

  it('updateQuantity changes an existing line, recomputing the subtotal', () => {
    store.addItem('garam-masala', 1);
    store.updateQuantity('garam-masala', 5);

    expect(store.itemCount()).toBe(5);
    expect(store.subtotalInPaise()).toBe(19900 * 5);
  });

  it('updateQuantity to zero or below removes the item entirely', () => {
    store.addItem('garam-masala');
    store.updateQuantity('garam-masala', 0);

    expect(store.isEmpty()).toBe(true);
  });

  it('removeItem takes a single product out of the cart without touching the others', () => {
    store.addItem('garam-masala');
    store.addItem('chivda');

    store.removeItem('garam-masala');

    expect(store.items()).toEqual([{ productId: 'chivda', quantity: 1 }]);
  });

  it('a valid promo code discounts the subtotal, and the total reflects it', () => {
    store.addItem('garam-masala', 1); // 199.00

    store.applyPromoCode('diwali10'); // lowercase on purpose - should still work

    expect(store.discountPercent()).toBe(10);
    expect(store.discountInPaise()).toBe(Math.round(19900 * 0.1));
    expect(store.totalInPaise()).toBe(store.subtotalInPaise() - store.discountInPaise());
  });

  it('an unknown promo code applies no discount', () => {
    store.addItem('garam-masala', 1);
    store.applyPromoCode('NOTAREALCODE');

    expect(store.promoCode()).toBeNull();
    expect(store.discountPercent()).toBe(0);
    expect(store.totalInPaise()).toBe(store.subtotalInPaise());
  });

  it('clearCart empties the items and resets the promo code', () => {
    store.addItem('garam-masala');
    store.applyPromoCode('DIWALI10');

    store.clearCart();

    expect(store.isEmpty()).toBe(true);
    expect(store.promoCode()).toBeNull();
  });

  it('persists to localStorage on every change, and a new instance restores from it', () => {
    store.addItem('garam-masala', 3);
    // effect() doesn't run synchronously the instant a signal changes - it's flushed as part
    // of the next change-detection tick. TestBed.tick() forces that to happen right now,
    // instead of relying on an app-level tick that isn't running in this test at all.
    TestBed.tick();

    // Force a brand new CartStore instance (simulating a page refresh) and check it picks up
    // what the effect() persisted, rather than starting empty.
    TestBed.resetTestingModule();
    const freshStore = TestBed.inject(CartStore);

    expect(freshStore.items()).toEqual([{ productId: 'garam-masala', quantity: 3 }]);
  });
});
