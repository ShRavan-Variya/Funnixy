import Image from "next/image";
import Link from "next/link";
import { Instagram, ShieldCheck, Youtube } from "lucide-react";
import { FooterTicker } from "@/components/footer-ticker";
import { concernLinks } from "@/lib/concerns";

    // Track Your Order
    // Chat with us on WhatsApp
    // Privacy Policy
    // Shipping & Return
    // Terms & Conditions

    // care@vitallfizz.com
    // +91 99097 19195

const collectionsLinks = [
  ...concernLinks,
  // { label: "Shop Supplements", href: "/shop" },
  // { label: "Shop Food", href: "/shop" },
  // { label: "Shop Beauty", href: "/shop" },
  // { label: "Best Sellers", href: "/shop" },
  // { label: "New Launches", href: "/shop" },
  // { label: "Flash Sale", href: "/shop" },
  // { label: "Hot Prices", href: "/shop" },
  // { label: "Combos", href: "/shop" },
  // { label: "Deal of the Day", href: "/shop" }
];

const learnLinks = [
  { label: "Blog", href: "/blog" },
  { label: "Authors", href: "/about" },
  { label: "Our Story", href: "/our-story" },
  { label: "Personal Guidance", href: "/guidance" },
  // { label: "Clean Label Project", href: "/about" },
  // { label: "Pledge a Tree", href: "/about" }
];

const connectLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Chat with us", href: "/contact" }
];

const legalLinks = [
  { label: "Refund & Cancellation", href: "/refund-policy" },
  { label: "Shipping and Delivery", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" }
];

const accountLinks = [
  { label: "Login", href: "/login" },
  { label: "Track Your Order", href: "/dashboard" }
];

const tickerPoints = [
  "Glutan Free",
  "Non-GMO",
  "No Artificial Flavours",
  "No Preservatives",
  "Soy Free"
];

export function Footer() {
  return (
    <footer className="mt-16 bg-[var(--footer-background)] text-[var(--footer-foreground)]">
      <div className="footer-shell grid gap-y-11 py-11 md:grid-cols-2 md:gap-x-12 md:py-14 lg:grid-cols-[minmax(20rem,1.35fr)_minmax(9rem,0.72fr)_minmax(9rem,0.72fr)_minmax(10.5rem,0.82fr)] lg:gap-x-10 xl:grid-cols-[minmax(25rem,1.45fr)_minmax(10.5rem,0.7fr)_minmax(10.5rem,0.7fr)_minmax(12rem,0.82fr)] xl:gap-x-16">
        <div className="max-w-[34rem] md:col-span-2 lg:col-span-1">
          <div className="font-[var(--font-display)] text-[3rem] font-semibold leading-none tracking-[-0.035em] sm:text-[3.35rem] lg:text-[3.5rem]">
            Funnixy
          </div>
          <div className="mt-3 flex items-center gap-3 text-[var(--footer-muted)]">
            {/* <span className="text-[0.9rem]">Stalk our socials</span> */}
            <a
              href="https://youtube.com"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <Youtube size={16} />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <Instagram size={16} />
            </a>
          </div>
          {/* <p className="mt-8 max-w-[18rem] text-[1.42rem] leading-[1.14] tracking-[-0.045em] text-[var(--footer-foreground)] md:max-w-[19rem] md:text-[1.58rem]">
            Sign up for the <span className="font-semibold">Funnixy Pocket</span> rewards program and unlock cool benefits instantly!
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex min-w-[11.4rem] items-center justify-center rounded-[999px] bg-[var(--accent-strong)] px-8 py-3.5 text-[0.92rem] font-bold uppercase tracking-[0.08em] text-[var(--primary-strong)] transition hover:brightness-105"
          >
            Sign Up
          </Link> */}
          <div className="mt-10 space-y-1.5 text-[0.95rem] font-normal leading-[1.38] text-[var(--footer-foreground)] sm:text-[1rem]">
            <p><span className="font-semibold">Company Name:</span> SARJANVITA LLP</p>
            <p><span className="font-semibold">CIN:</span> 27ABCDE1234F1Z5</p>
            <p><span className="font-semibold">Corporate office Address:</span> 123 Wellness Street, Health City, India</p>
            <p><span className="font-semibold">Regd Office:</span> 123 Wellness Street, Health City, India</p>
            <p><span className="font-semibold">Email:</span> compliance@plixlife.com</p>
          </div>
          <p className="mt-6 text-[0.98rem] font-normal leading-[1.45] text-[var(--footer-foreground)] sm:text-[1.05rem]">
            Sign up for exclusive deals and offers
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex min-w-[11.4rem] items-center justify-center rounded-[999px] bg-[var(--accent-strong)] px-8 py-3.5 text-[0.92rem] font-bold uppercase tracking-[0.08em] text-[var(--primary-strong)] transition hover:brightness-105"
          >
            Sign Up
          </Link>
          <p className="mt-4 text-[0.86rem] leading-6 text-[var(--footer-muted)]">
            By signing up, you agree to our Privacy Policy.
          </p>
        </div>

        <div className="pt-1">
          <p className="mb-5 text-[1.1rem] font-semibold leading-none tracking-[-0.03em] md:text-[1.2rem]">Collections</p>
          <div className="space-y-3.5 text-[0.96rem] leading-[1.2] md:text-[1rem]">
            {collectionsLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer-link block">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-1">
          <div>
            <p className="mb-5 text-[1.1rem] font-semibold leading-none tracking-[-0.03em] md:text-[1.2rem]">Learn</p>
            <div className="space-y-3.5 text-[0.96rem] leading-[1.2] md:text-[1rem]">
              {learnLinks.map((link) => (
                <Link key={link.label} href={link.href} className="footer-link block">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-11">
            <p className="mb-5 text-[1.1rem] font-semibold leading-none tracking-[-0.03em] md:text-[1.2rem]">Connect</p>
            <div className="space-y-3.5 text-[0.96rem] leading-[1.2] md:text-[1rem]">
              {connectLinks.map((link) => (
                <Link key={link.label} href={link.href} className="footer-link block">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-1">
          <div>
            <p className="mb-5 text-[1.1rem] font-semibold leading-none tracking-[-0.03em] md:text-[1.2rem]">Legal</p>
            <div className="space-y-3.5 text-[0.96rem] leading-[1.2] md:text-[1rem]">
              {legalLinks.map((link) => (
                <Link key={link.label} href={link.href} className="footer-link block">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-11">
            <p className="mb-5 text-[1.1rem] font-semibold leading-none tracking-[-0.03em] md:text-[1.2rem]">My Account</p>
            <div className="space-y-3.5 text-[0.96rem] leading-[1.2] md:text-[1rem]">
              {accountLinks.map((link) => (
                <Link key={link.label} href={link.href} className="footer-link block">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <FooterTicker items={tickerPoints} />

      <div className="footer-shell flex flex-col gap-4 py-3 text-sm text-[var(--footer-muted)] md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-5">
          <span className="text-[11px] md:text-xs">© Funnixy 2026</span>
          <div className="flex flex-wrap items-center gap-3">
            <Image
              src="/images/makeinindia.png"
              alt="Made in India"
              width={32}
              height={32}
              className="h-auto w-[32px] object-contain brightness-0 invert"
            />
            <Image
              src="/images/makeinindia2.png"
              alt="Made in India2"
              width={32}
              height={32}
              className="h-auto w-[32px] object-contain brightness-0 invert"
            />
            <Image
              src="/images/gmp-certified.png"
              alt="GMP Certified"
              width={32}
              height={32}
              className="h-auto w-[32px] object-contain brightness-0 invert"
            />
            <Image
              src="/images/fssai.png"
              alt="FSSAI"
              width={32}
              height={32}
              className="h-auto w-[32px] object-contain brightness-0 invert"
            />
          </div>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <div className="flex items-center gap-2 text-[var(--payment-accent)]">
            <ShieldCheck size={16} />
            <span className="text-[11px] md:text-xs">Safe & secure payment processing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
