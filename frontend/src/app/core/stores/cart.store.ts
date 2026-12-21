import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';
import { CatalogStore } from './catalog.store';

export interface CartLineItem {
  product: Product;
  quantity: number;
  lineTotalInPaise: number;
}

const STORAGE_KEY = 'cart-state-management.cart-items';
const PROMO_CODES: Record<string, number> = { DIWALI10: 10, FIRSTBUY: 15 };

/**
 * The cart's source of truth: a signal holding just `{ productId, quantity }[]` - deliberately
 * nothing more. Everything else (line items with resolved product details, subtotal, discount,
 * total) is `computed()` from that one signal plus the promo code signal, so there's no way
 * for the displayed total to drift out of sync with the actual items - it's recalculated, not
 * stored and manually kept up to date.
 */
@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly catalog = inject(CatalogStore);

  readonly items = signal<CartItem[]>(this.restoreFromStorage());
  readonly promoCode = signal<string | null>(null);

  readonly itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));

  readonly lineItems = computed<CartLineItem[]>(() =>
    this.items()
      .map((item) => {
        const product = this.catalog.getProduct(item.productId);
        if (!product) {
          return null;
        }
        return { product, quantity: item.quantity, lineTotalInPaise: product.priceInPaise * item.quantity };
      })
      .filter((lineItem): lineItem is CartLineItem => lineItem !== null),
  );

  readonly subtotalInPaise = computed(() =>
    this.lineItems().reduce((sum, lineItem) => sum + lineItem.lineTotalInPaise, 0),
  );

  readonly discountPercent = computed(() => {
    const code = this.promoCode();
    return code ? (PROMO_CODES[code] ?? 0) : 0;
  });

  readonly discountInPaise = computed(() =>
    Math.round((this.subtotalInPaise() * this.discountPercent()) / 100),
  );

  readonly totalInPaise = computed(() => this.subtotalInPaise() - this.discountInPaise());

  readonly isEmpty = computed(() => this.items().length === 0);

  constructor() {
    // The one and only place the cart gets persisted - runs automatically every time `items`
    // changes, so every add/remove/quantity-change is saved without each of those methods
    // needing to remember to call a save() function themselves.
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  addItem(productId: string, quantity = 1): void {
    this.items.update((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...current, { productId, quantity }];
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    this.items.update((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
    );
  }

  removeItem(productId: string): void {
    this.items.update((current) => current.filter((item) => item.productId !== productId));
  }

  applyPromoCode(code: string): void {
    const normalized = code.trim().toUpperCase();
    this.promoCode.set(normalized in PROMO_CODES ? normalized : null);
  }

  clearCart(): void {
    this.items.set([]);
    this.promoCode.set(null);
  }

  private restoreFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
