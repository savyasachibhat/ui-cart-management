export type Category = 'snacks' | 'spices' | 'handicrafts' | 'apparel';

export const CATEGORY_LABELS: Record<Category, string> = {
  snacks: 'Snacks',
  spices: 'Spices',
  handicrafts: 'Handicrafts',
  apparel: 'Apparel',
};

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  priceInPaise: number;
  inStock: boolean;
}
