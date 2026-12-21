import { Component, inject, signal } from '@angular/core';
import { Button } from 'ui-kit';
import { CartStore } from '../../../core/stores/cart.store';
import { CartItemRow } from '../cart-item-row/cart-item-row';

@Component({
  selector: 'app-cart-panel',
  standalone: true,
  imports: [CartItemRow, Button],
  templateUrl: './cart-panel.html',
  styleUrl: './cart-panel.css',
})
export class CartPanel {
  readonly cart = inject(CartStore);
  readonly promoInput = signal('');

  formatRupees(priceInPaise: number): string {
    return `₹${(priceInPaise / 100).toFixed(2)}`;
  }

  onPromoInput(event: Event): void {
    this.promoInput.set((event.target as HTMLInputElement).value);
  }

  applyPromo(): void {
    this.cart.applyPromoCode(this.promoInput());
  }
}
