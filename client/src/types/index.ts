// Product from Fake Store API
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Item in our cart
export interface CartItem {
  productId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

// The cart object from our backend
export interface Cart {
  items: CartItem[];
  total: number;
}

// Receipt from checkout
export interface Receipt {
  receiptId: string;
  user: {
    name: string;
    email: string;
  };
  items: CartItem[];
  total: number;
  timestamp: string;
}
