import { fallbackProducts } from "@/lib/products";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export const api = {
  getProducts: async () => {
    try {
      return await request("/products");
    } catch {
      return fallbackProducts;
    }
  },
  getProduct: async (slug) => {
    try {
      return await request(`/products/${slug}`);
    } catch {
      return fallbackProducts.find((product) => product.slug === slug);
    }
  },
  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  forgotPassword: (body) =>
    request("/auth/forgot-password", { method: "POST", body: JSON.stringify(body) }),
  validateCoupon: (body) =>
    request("/coupons/validate", { method: "POST", body: JSON.stringify(body) }),
  createOrder: (body, token) =>
    request("/orders", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { Authorization: `Bearer ${token}` }
    }),
  getMyOrders: (token) =>
    request("/orders/mine", { headers: { Authorization: `Bearer ${token}` } }),
  getUsers: (token) => request("/users", { headers: { Authorization: `Bearer ${token}` } }),
  updateWishlist: (body, token) =>
    request("/users/wishlist", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { Authorization: `Bearer ${token}` }
    }),
  createProduct: (body, token) =>
    request("/products", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { Authorization: `Bearer ${token}` }
    }),
  getOrders: (token) => request("/orders", { headers: { Authorization: `Bearer ${token}` } })
};
