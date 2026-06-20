import { Product } from './data/products';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  balance: number; // in Tomans equivalent or units
  loyaltyPoints: number; // loyalty reward points
  sensoryPreference: 'light' | 'medium' | 'dark' | 'all';
  brewMethod: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  size: string;
  grind: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  paymentMethod: 'wallet' | 'card';
  status: 'processing' | 'shipped' | 'delivered';
  shippingAddress: string;
}
