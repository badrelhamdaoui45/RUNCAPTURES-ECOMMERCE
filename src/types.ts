export type ProductCategory = 'watches' | 'accessories';

export interface WatchVariant {
  id: string;
  name: string;
  swatchHex: string;
  secondaryHex?: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  badge?: string;
  price: number;
  weightGrams: number;
  batteryHours?: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  inBox: string[];
  variants: WatchVariant[];
  sizes: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

