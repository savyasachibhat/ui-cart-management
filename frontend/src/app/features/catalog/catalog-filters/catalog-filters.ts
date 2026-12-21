import { Component, inject } from '@angular/core';
import { CATEGORY_LABELS, Category } from '../../../core/models/product.model';
import { CatalogStore, SortOption } from '../../../core/stores/catalog.store';

@Component({
  selector: 'app-catalog-filters',
  standalone: true,
  templateUrl: './catalog-filters.html',
  styleUrl: './catalog-filters.css',
})
export class CatalogFilters {
  readonly store = inject(CatalogStore);
  readonly categoryLabels = CATEGORY_LABELS;

  onSearchInput(event: Event): void {
    this.store.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onCategoryChange(event: Event): void {
    this.store.selectedCategory.set((event.target as HTMLSelectElement).value as Category | 'all');
  }

  onSortChange(event: Event): void {
    this.store.sortBy.set((event.target as HTMLSelectElement).value as SortOption);
  }
}
