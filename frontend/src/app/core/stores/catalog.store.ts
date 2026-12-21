import { Injectable, computed, signal } from '@angular/core';
import { SEED_PRODUCTS } from '../data/products.data';
import { Category, Product } from '../models/product.model';

export type SortOption = 'name' | 'price-asc' | 'price-desc';

/**
 * Everything about "browsing the catalog" lives here as signals, not scattered across
 * components: the raw product list never changes, but search/category/sort do, and
 * `filteredProducts` is a `computed()` that recalculates automatically whenever any of its
 * three inputs change - no manual subscriptions, no re-running a filter function by hand in a
 * component's ngOnChanges.
 */
@Injectable({ providedIn: 'root' })
export class CatalogStore {
  private readonly products = signal<Product[]>(SEED_PRODUCTS);

  readonly searchTerm = signal('');
  readonly selectedCategory = signal<Category | 'all'>('all');
  readonly sortBy = signal<SortOption>('name');

  readonly categories = computed(() => {
    const unique = new Set(this.products().map((p) => p.category));
    return Array.from(unique);
  });

  readonly filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
    const sort = this.sortBy();

    let result = this.products().filter((product) => {
      const matchesTerm = !term || product.name.toLowerCase().includes(term);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesTerm && matchesCategory;
    });

    result = [...result].sort((a, b) => {
      if (sort === 'price-asc') return a.priceInPaise - b.priceInPaise;
      if (sort === 'price-desc') return b.priceInPaise - a.priceInPaise;
      return a.name.localeCompare(b.name);
    });

    return result;
  });

  getProduct(productId: string): Product | undefined {
    return this.products().find((p) => p.id === productId);
  }
}
