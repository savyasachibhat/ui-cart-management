import { Component, input, output } from '@angular/core';
import { Badge, Button, Card } from 'ui-kit';
import { CATEGORY_LABELS, Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [Card, Badge, Button],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly addToCart = output<void>();

  readonly categoryLabels = CATEGORY_LABELS;

  formatRupees(priceInPaise: number): string {
    return `₹${(priceInPaise / 100).toFixed(2)}`;
  }
}
