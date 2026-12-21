import { Component, inject, signal } from '@angular/core';
import { Badge, Button, Modal } from 'ui-kit';
import { CartStore } from '../../core/stores/cart.store';
import { CatalogFilters } from '../../features/catalog/catalog-filters/catalog-filters';
import { ProductList } from '../../features/catalog/product-list/product-list';
import { CartPanel } from '../../features/cart/cart-panel/cart-panel';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [Button, Badge, Modal, CatalogFilters, ProductList, CartPanel],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.css',
})
export class AppShell {
  readonly cart = inject(CartStore);
  readonly isCartOpen = signal(false);

  openCart(): void {
    this.isCartOpen.set(true);
  }

  closeCart(): void {
    this.isCartOpen.set(false);
  }
}
