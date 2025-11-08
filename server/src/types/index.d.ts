import { Document } from "mongoose";

// Type for the product fetched from Fake Store API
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

// Type for the item stored in our cart
export interface CartItem {
  productId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

// Type for our User model
export interface IUser extends Document {
  _id: string; // Using a string for the mock user ID
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

// Type for our Cart model
export interface ICart extends Document {
  user: IUser["_id"];
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

// Extend the Express Request object to include our user
declare global {
  namespace Express {
    export interface Request {
      user?: IUser;
    }
  }
  export interface IRequestWithUser extends Express.Request {
    user?: IUser;
  }
}
