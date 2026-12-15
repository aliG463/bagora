export type ProductCategory = 'Sacs à main' | 'Sacs à dos' | 'Voyage' | 'Accessoires';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  previousPrice?: number;
  image: string;
  imageAlt: string;
  description: string;
  color: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
