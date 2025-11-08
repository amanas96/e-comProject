import axios from "axios";
import { Product } from "../types";

const API_URL = "https://fakestoreapi.com";

let productCache: Product[] | null = null;
let cacheTime: number | null = null;

const CACHE_DURATION = 60 * 60 * 1000;

export const fetchProductsFromAPI = async (): Promise<Product[]> => {
  const now = Date.now();
  if (productCache && cacheTime && now - cacheTime < CACHE_DURATION) {
    return productCache;
  }

  try {
    // Fetch 10 products
    const { data } = await axios.get<Product[]>(`${API_URL}/products?limit=10`);
    productCache = data;
    cacheTime = now;
    return data;
  } catch (error) {
    console.error("Failed to fetch products from Fake Store API:", error);
    throw new Error("Could not fetch products");
  }
};

export const fetchSingleProductFromAPI = async (
  productId: number
): Promise<Product> => {
  if (productCache) {
    const product = productCache.find((p) => p.id === productId);
    if (product) {
      return product;
    }
  }

  try {
    const { data } = await axios.get<Product>(
      `${API_URL}/products/${productId}`
    );
    return data;
  } catch (error) {
    console.error(`Failed to fetch product ${productId}:`, error);
    throw new Error("Could not fetch product");
  }
};
