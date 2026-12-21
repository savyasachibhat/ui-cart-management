import { TestBed } from '@angular/core/testing';
import { CatalogStore } from './catalog.store';

describe('CatalogStore', () => {
  let store: CatalogStore;

  beforeEach(() => {
    store = TestBed.inject(CatalogStore);
    store.searchTerm.set('');
    store.selectedCategory.set('all');
    store.sortBy.set('name');
  });

  it('includes every seeded product with no filters applied', () => {
    expect(store.filteredProducts().length).toBeGreaterThan(5);
  });

  it('filters by search term, case-insensitively', () => {
    store.searchTerm.set('khakra');

    const names = store.filteredProducts().map((p) => p.name);
    expect(names).toEqual(['Methi Khakra (Pack of 2)']);
  });

  it('filters by category', () => {
    store.selectedCategory.set('spices');

    const categories = new Set(store.filteredProducts().map((p) => p.category));
    expect(categories).toEqual(new Set(['spices']));
  });

  it('combines search and category filters', () => {
    store.searchTerm.set('masala');
    store.selectedCategory.set('spices');

    expect(store.filteredProducts().map((p) => p.id)).toEqual(['garam-masala']);
  });

  it('sorts by price ascending', () => {
    store.selectedCategory.set('snacks');
    store.sortBy.set('price-asc');

    const prices = store.filteredProducts().map((p) => p.priceInPaise);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('sorts by price descending', () => {
    store.selectedCategory.set('snacks');
    store.sortBy.set('price-desc');

    const prices = store.filteredProducts().map((p) => p.priceInPaise);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  it('recomputes automatically as soon as a signal changes - no manual refresh needed', () => {
    expect(store.filteredProducts().length).toBeGreaterThan(1);

    store.searchTerm.set('this matches nothing at all');

    expect(store.filteredProducts()).toEqual([]);
  });

  it('getProduct finds a product by id, or returns undefined', () => {
    expect(store.getProduct('garam-masala')?.name).toBe('Garam Masala');
    expect(store.getProduct('does-not-exist')).toBeUndefined();
  });
});
