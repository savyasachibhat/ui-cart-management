import { Component, input, output } from '@angular/core';
import { Button } from 'ui-kit';
import { CartLineItem } from '../../../core/stores/cart.store';

@Component({
  selector: 'app-cart-item-row',
  standalone: true,
  imports: [Button],
  templateUrl: './cart-item-row.html',
  styleUrl: './cart-item-row.css',
})
export class CartItemRow {
  readonly lineItem = input.required<CartLineItem>();
  readonly quantityChange = output<number>();
  readonly remove = output<void>();

  formatRupees(priceInPaise: number): string {
    return `₹${(priceInPaise / 100).toFixed(2)}`;
  }
}
