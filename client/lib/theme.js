export const theme = {
  fonts: {
    sansVar: "--font-sans",
    displayVar: "--font-display",
    accentVar: "--font-accent"
  },
  colors: {
    background: "#f7fbf7",
    backgroundAlt: "#ffffff",
    surface: "rgba(255, 255, 255, 0.8)",
    surfaceStrong: "rgba(255, 255, 255, 0.92)",
    foreground: "#102117",
    muted: "#5f7365",
    primary: "#1d6b44",
    primaryStrong: "#0f4f2f",
    accent: "#dff3e5",
    accentStrong: "#63cf7c",
    footerBackground: "#176534",
    footerForeground: "#fbf8ec",
    footerMuted: "rgba(251, 248, 236, 0.82)",
    tickerBackground: "#f4db67",
    tickerForeground: "#176534",
    paymentAccent: "#7affa2",
    border: "rgba(16, 33, 23, 0.08)",
    borderStrong: "rgba(255, 255, 255, 0.16)",
    badgeBackground: "#102117",
    badgeForeground: "#ffffff",
    rating: "#f4a52c",
    toastBackground: "#102117",
    toastForeground: "#ffffff"
  },
  gradients: {
    page:
      "radial-gradient(circle at top left, rgba(151, 221, 171, 0.35), transparent 28%), radial-gradient(circle at top right, rgba(222, 255, 228, 0.9), transparent 24%), linear-gradient(180deg, #f7fbf7 0%, #ffffff 100%)"
  },
  shadow: {
    soft: "0 18px 50px rgba(11, 31, 20, 0.08)"
  },
  radii: {
    xl: "28px",
    xxl: "32px",
    pill: "999px"
  },
  spacing: {
    container: "min(1200px, calc(100%))"
  }
};

export const themeCssVariables = {
  "--background": theme.colors.background,
  "--background-alt": theme.colors.backgroundAlt,
  "--surface": theme.colors.surface,
  "--surface-strong": theme.colors.surfaceStrong,
  "--foreground": theme.colors.foreground,
  "--muted": theme.colors.muted,
  "--primary": theme.colors.primary,
  "--primary-strong": theme.colors.primaryStrong,
  "--accent": theme.colors.accent,
  "--accent-strong": theme.colors.accentStrong,
  "--footer-background": theme.colors.footerBackground,
  "--footer-foreground": theme.colors.footerForeground,
  "--footer-muted": theme.colors.footerMuted,
  "--ticker-background": theme.colors.tickerBackground,
  "--ticker-foreground": theme.colors.tickerForeground,
  "--payment-accent": theme.colors.paymentAccent,
  "--border": theme.colors.border,
  "--border-strong": theme.colors.borderStrong,
  "--badge-background": theme.colors.badgeBackground,
  "--badge-foreground": theme.colors.badgeForeground,
  "--rating": theme.colors.rating,
  "--toast-background": theme.colors.toastBackground,
  "--toast-foreground": theme.colors.toastForeground,
  "--shadow": theme.shadow.soft,
  "--radius-xl": theme.radii.xl,
  "--radius-xxl": theme.radii.xxl,
  "--radius-pill": theme.radii.pill,
  "--container-width": theme.spacing.container,
  "--page-gradient": theme.gradients.page
};
