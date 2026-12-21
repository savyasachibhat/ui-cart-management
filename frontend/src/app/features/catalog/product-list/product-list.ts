import { Component, inject } from '@angular/core';
import { CatalogStore } from '../../../core/stores/catalog.store';
import { CartStore } from '../../../core/stores/cart.store';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  readonly catalog = inject(CatalogStore);
  private readonly cart = inject(CartStore);

  addToCart(productId: string): void {
    this.cart.addItem(productId);
  }
}
