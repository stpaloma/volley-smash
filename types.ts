export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  imageUrl: string;
  category: 'Power' | 'Control' | 'Hybrid';
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Page {
  HOME = 'HOME',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CHECKOUT = 'CHECKOUT',
  SUCCESS = 'SUCCESS',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}