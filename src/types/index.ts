export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  name: string;
  email: string;
  address: string;
  city: string;
}
