"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Gift, Menu, Minus, Plus, Search, ShoppingBag, User, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { concernLinks } from "@/lib/concerns";
import { useStore } from "@/context/store-context";

const formatPrice = (price) => `Rs. ${Number(price || 0).toLocaleString("en-IN")}`;

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { cart, totals, updateQuantity, removeFromCart, user } = useStore();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [concernOpen, setConcernOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [desktopSearchText, setDesktopSearchText] = useState("");

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const isSearchPage = pathname === "/search";

  useEffect(() => {
    document.body.style.overflow = cartOpen || mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, mobileOpen]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setMobileOpen(false);
        setDesktopSearchOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setConcernOpen(false);
  };

  const openCart = () => {
    closeMobileMenu();
    setCartOpen(true);
  };

  const closeDesktopSearch = () => {
    setDesktopSearchOpen(false);
    setDesktopSearchText("");
  };

  const submitDesktopSearch = (event) => {
    event.preventDefault();
    const searchtext = desktopSearchText.trim();
    if (!searchtext) return;
    const currentParams =
      typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search);

    const params = new URLSearchParams({
      gte: currentParams.get("gte") ?? "",
      lte: currentParams.get("lte") ?? "",
      searchtext
    });
    router.push(`/search?${params.toString()}`);
    setDesktopSearchOpen(false);
  };

  const desktopNavLinks = (
    <>
      {/* <Link href="/" onClick={() => setMobileOpen(false)} className="nav-link">
        Home
      </Link> */}
      <Link href="/shop?sort=rating" onClick={() => setMobileOpen(false)} className="nav-link">
        Best Sellers
      </Link>
      <div className="group relative">
        <Link href="/collections" onClick={() => setMobileOpen(false)} className="nav-link">
          Shop by Concern
        </Link>
        <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 translate-y-3 rounded-2xl border border-black/10 bg-white p-2 text-[0.95rem] text-[var(--foreground)] opacity-0 shadow-[0_22px_70px_rgba(16,33,23,0.16)] transition duration-200 group-hover:visible group-hover:translate-y-2 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-2 group-focus-within:opacity-100">
          <div className="absolute -top-3 left-0 h-3 w-full" />
          {concernLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl px-4 py-3 transition hover:bg-[var(--accent)] hover:text-[var(--primary-strong)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="nav-link">
        Track Your Order
      </Link>
      <Link href="/contact" onClick={() => setMobileOpen(false)} className="nav-link">
        Contact
      </Link>
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 text-[var(--foreground)] shadow-[0_10px_30px_rgba(16,33,23,0.05)] backdrop-blur-xl">
        <div className="bg-[var(--primary-strong)] px-4 py-2 text-center text-[0.82rem] font-medium text-white sm:text-sm">
          Free shipping on orders above Rs. 1000
        </div>
        <div className="footer-shell hidden min-h-[5rem] items-center justify-between gap-5 py-3 lg:flex">
          <Link
            href="/"
            className="font-[var(--font-display)] text-[2rem] font-semibold leading-none tracking-[-0.04em] text-[var(--primary-strong)] sm:text-[2.4rem]"
          >
            Funnixy
          </Link>

          <nav className="hidden items-center gap-8 text-[0.92rem] font-medium uppercase tracking-[0.03em] lg:flex">
            {desktopNavLinks}
          </nav>

          {desktopSearchOpen && !isSearchPage ? (
            <form
              onSubmit={submitDesktopSearch}
              className="desktop-search-form flex w-[min(34rem,38vw)] items-center gap-2 rounded-full border border-black/10 bg-[var(--accent)] px-3 py-2"
            >
              <Search size={20} strokeWidth={1.8} className="shrink-0 text-[var(--muted)]" />
              <input
                autoFocus
                value={desktopSearchText}
                onChange={(event) => setDesktopSearchText(event.target.value)}
                placeholder="Search products"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
              {/* <button
                type="submit"
                aria-label="Search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white transition hover:bg-[var(--primary-strong)]"
              >
                <Search size={16} strokeWidth={2} />
              </button> */}
              <button
                type="button"
                aria-label="Close search"
                onClick={closeDesktopSearch}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition hover:bg-white"
              >
                <X size={18} strokeWidth={1.9} />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href={user ? "/dashboard" : "/login"} aria-label="Account" className="nav-icon-button hidden sm:inline-flex">
                <User size={21} strokeWidth={1.8} />
              </Link>
              {!isSearchPage ? (
                <button
                  type="button"
                  aria-label="Search products"
                  onClick={() => setDesktopSearchOpen(true)}
                  className="nav-icon-button hidden sm:inline-flex"
                >
                  <Search size={22} strokeWidth={1.8} />
                </button>
              ) : null}
              <Link href="/wishlist" aria-label="Wishlist" className="nav-icon-button hidden sm:inline-flex">
                <Gift size={22} strokeWidth={1.8} />
              </Link>
              <button type="button" aria-label="Open cart" onClick={openCart} className="nav-icon-button relative">
                <ShoppingBag size={22} strokeWidth={1.8} />
                {cartCount > 0 ? (
                  <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[var(--accent-strong)] px-1.5 text-center text-[10px] font-bold text-[var(--primary-strong)]">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            </div>
          )}
        </div>

        <div className="footer-shell grid min-h-[4.6rem] grid-cols-[1fr_auto_1fr] items-center gap-3 py-2 lg:hidden">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="nav-icon-button"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>
          </div>

          <Link
            href="/"
            className="font-[var(--font-display)] text-[2.15rem] font-semibold leading-none tracking-[-0.045em] text-[var(--primary-strong)] sm:text-[2.6rem]"
          >
            Funnixy
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button type="button" aria-label="Open cart" onClick={openCart} className="nav-icon-button relative">
              <ShoppingBag size={22} strokeWidth={1.8} />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[var(--accent-strong)] px-1.5 text-center text-[10px] font-bold text-[var(--primary-strong)]">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-white text-[var(--foreground)] lg:hidden">
          <div className="bg-[var(--primary-strong)] px-4 py-2 text-center text-[0.82rem] font-medium text-white">
            Free shipping on orders above Rs. 1000
          </div>
          <div className="footer-shell grid min-h-[4.6rem] grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-black/10 py-2">
            <div>
              <button type="button" aria-label="Close menu" onClick={closeMobileMenu} className="nav-icon-button">
                <X size={24} strokeWidth={1.8} />
              </button>
            </div>
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="font-[var(--font-display)] text-[2.15rem] font-semibold leading-none tracking-[-0.045em] text-[var(--primary-strong)] sm:text-[2.6rem]"
            >
              Funnixy
            </Link>
            <div className="flex justify-end">
              <button type="button" aria-label="Open cart" onClick={openCart} className="nav-icon-button relative !h-9 !w-9 sm:!h-11 sm:!w-11">
                <ShoppingBag size={22} strokeWidth={1.8} />
                {cartCount > 0 ? (
                  <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[var(--accent-strong)] px-1.5 text-center text-[10px] font-bold text-[var(--primary-strong)]">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            </div>
          </div>

          <div className="footer-shell flex min-h-[calc(100dvh-7.55rem)] flex-col py-6">
            <form action="/search" className="relative">
              <input type="hidden" name="gte" value="" />
              <input type="hidden" name="lte" value="" />
              <Search
                size={20}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                name="searchtext"
                type="search"
                placeholder="Search products"
                className="h-12 w-full rounded-full border border-black/10 bg-[var(--accent)] pl-12 pr-4 text-sm outline-none transition focus:border-[var(--primary)] focus:bg-white"
              />
            </form>

            <nav className="grid gap-3 py-7 text-sm font-semibold uppercase tracking-[0.06em]">
              <Link href="/" onClick={closeMobileMenu} className="nav-link w-full">
                Home
              </Link>
              <Link href="/shop?sort=rating" onClick={closeMobileMenu} className="nav-link w-full">
                Best Sellers
              </Link>
              <button
                type="button"
                aria-expanded={concernOpen}
                onClick={() => setConcernOpen((open) => !open)}
                className="nav-link w-full justify-between text-left font-semibold uppercase tracking-[0.06em]"
              >
                <span>Shop by Concern</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${concernOpen ? "rotate-180" : ""}`}
                />
              </button>
              {concernOpen ? (
                <div className="grid gap-1 rounded-2xl bg-[var(--accent)] p-3 normal-case tracking-normal">
                  {concernLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="rounded-xl px-4 py-3 font-medium text-[var(--primary-strong)] transition hover:bg-white/70"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
              <Link href="/contact" onClick={closeMobileMenu} className="nav-link w-full">
                Contact
              </Link>
              <Link href="/dashboard" onClick={closeMobileMenu} className="nav-link w-full">
                Track Your Order
              </Link>
            </nav>

            <div className="mt-auto grid grid-cols-2 gap-3 border-t border-black/10 pt-5">
              <Link
                href={user ? "/dashboard" : "/login"}
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-full border border-black/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.05em] transition hover:bg-[var(--accent)]"
              >
                <User size={18} strokeWidth={1.8} />
                Account
              </Link>
              <Link
                href="/wishlist"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-full border border-black/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.05em] transition hover:bg-[var(--accent)]"
              >
                <Gift size={18} strokeWidth={1.8} />
                Wishlist
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <div
        className={`fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] transition-opacity duration-300 ${
          cartOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[28rem] flex-col bg-white text-[var(--foreground)] shadow-[-24px_0_80px_rgba(16,33,23,0.22)] transition-transform duration-300 sm:max-w-[30rem] ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!cartOpen}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className="text-[1.8rem] font-semibold leading-none tracking-[-0.035em] text-[var(--primary-strong)]">
            {cart.length ? "Your cart" : "Cart"}
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:bg-[var(--primary-strong)]"
          >
            <X size={26} strokeWidth={1.7} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
            <ShoppingBag size={52} strokeWidth={1.4} className="mb-8 text-[var(--primary)]" />
            <h3 className="text-[1.85rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--primary-strong)]">
              Your cart is empty
            </h3>
            <Link
              href="/shop"
              onClick={() => setCartOpen(false)}
              className="mt-8 w-full max-w-[18rem] rounded-full border border-black bg-[var(--ticker-background)] px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:brightness-95"
            >
              Continue Shopping
            </Link>
            <div className="mt-12">
              <p className="text-[1.55rem] font-normal tracking-[-0.03em] text-[var(--primary-strong)]">Have an account?</p>
              <Link href="/login" onClick={() => setCartOpen(false)} className="mt-2 block text-sm text-[var(--foreground)]">
                Log in to check out faster.
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 pb-6">
              <div className="space-y-5">
                {cart.map((item) => (
                  <div key={item.slug} className="grid grid-cols-[6.25rem_1fr_auto] gap-4 border-b border-black/10 pb-5">
                    <Link href={`/product/${item.slug}`} onClick={() => setCartOpen(false)} className="relative h-[6.25rem] overflow-hidden rounded-lg bg-[var(--accent)]">
                      <Image src={item.image} alt={item.name} fill sizes="100px" className="object-cover" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/product/${item.slug}`} onClick={() => setCartOpen(false)} className="line-clamp-2 text-[1rem] font-medium leading-snug">
                        {item.name}
                      </Link>
                      {item.compareAtPrice ? (
                        <p className="mt-3 text-sm text-[var(--muted)] line-through">
                          {formatPrice(item.compareAtPrice)}
                        </p>
                      ) : null}
                      <p className="mt-2 text-[0.95rem] font-medium">{formatPrice(item.price)}</p>
                      <div className="mt-5 inline-flex items-center rounded-sm border border-black/10">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                          className="flex h-11 w-11 items-center justify-center transition hover:bg-[var(--accent)]"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="flex h-11 min-w-11 items-center justify-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                          className="flex h-11 w-11 items-center justify-center transition hover:bg-[var(--accent)]"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <p className="text-[0.95rem] font-medium">{formatPrice(item.price * item.quantity)}</p>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.slug)}
                        className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[var(--accent)]"
                      >
                        <X size={24} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-black/15 px-5 py-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[var(--primary-strong)]">Estimated total</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">Taxes included. Discounts and shipping calculated at checkout.</p>
                </div>
                <p className="shrink-0 text-[1.15rem] font-medium">{formatPrice(totals.total)}</p>
              </div>
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="mt-5 block rounded-full border border-black bg-[var(--ticker-background)] px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:brightness-95"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="mt-3 block rounded-full border border-black bg-[var(--ticker-background)] px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:brightness-95"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
