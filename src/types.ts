export type Category = 'PC Alkatrészek' | 'Épített PC-k' | 'Perifériák' | 'Kábelek';

export interface Product {
  id: string;
  name: string;
  category: Category;
  subCategory: string;
  price: number;
  description: string;
  image: string;
  specs: Record<string, string>;
  isGaming?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BillingInfo {
  fullName: string;
  email: string;
  phone: string;
  zipCode: string;
  city: string;
  address: string;
  taxNumber?: string;
  isCompany: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  billingInfo: BillingInfo;
  total: number;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}
