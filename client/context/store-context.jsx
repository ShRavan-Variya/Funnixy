"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

const StoreContext = createContext(null);

const readStorage = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  const stored = window.localStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setCart(readStorage("funnixy-cart", []));
    setWishlist(readStorage("funnixy-wishlist", []));
    setUser(readStorage("funnixy-user", null));
    setToken(readStorage("funnixy-token", null));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("funnixy-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("funnixy-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("funnixy-user", JSON.stringify(user));
    window.localStorage.setItem("funnixy-token", JSON.stringify(token));
  }, [user, token]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__funnixyToastTimer);
    window.__funnixyToastTimer = window.setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.slug === product.slug);
      if (existing) {
        return current.map((item) =>
          item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    notify(`${product.name} added to cart`);
  };

  const updateQuantity = (slug, quantity) => {
    setCart((current) =>
      current
        .map((item) => (item.slug === slug ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (slug) => {
    setCart((current) => current.filter((item) => item.slug !== slug));
  };

  const toggleWishlist = async (product) => {
    const exists = wishlist.some((item) => item.slug === product.slug);
    const next = exists
      ? wishlist.filter((item) => item.slug !== product.slug)
      : [...wishlist, product];
    setWishlist(next);

    if (token && product._id) {
      try {
        await api.updateWishlist({ productId: product._id }, token);
      } catch {
        // Local-first wishlist keeps the UX responsive even if API is offline.
      }
    }
  };

  const login = async (credentials, mode = "login") => {
    const response =
      mode === "login" ? await api.login(credentials) : await api.register(credentials);
    setUser(response.user);
    setToken(response.token);
    notify(`Welcome ${response.user.name}`);
    return response.user;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    notify("Signed out");
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;
    return {
      subtotal,
      shipping,
      total: subtotal + shipping
    };
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        token,
        toast,
        totals,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        login,
        logout,
        notify,
        setCart
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
