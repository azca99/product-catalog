export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  phone: string;
  thumbnail: string;
}

export interface ProductResponse {
  products: Product[];
}