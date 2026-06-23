export interface Product {
  id: string;
  name: string;
  category: 'Skin Care' | 'Maquiagem' | 'Cremes' | 'Perfumaria' | 'Roupas' | 'Joias';
  price: number;
  listPrice?: number;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  fullDescription: string;
  volumeOrWeight?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  image?: string;
  additionalImages?: string[];
  colors?: {
    name: string;
    code: string;
    hex: string;
    image: string;
    additionalImages?: string[];
  }[];
  steps?: { title: string; description: string }[];
  benefits?: string[];
  howToUse?: string;
  overlayText?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  CTA: string;
  category: string;
  gradient: string;
  textColor: string;
}
