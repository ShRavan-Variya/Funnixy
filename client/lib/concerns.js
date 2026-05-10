export const concernLinks = [
  { label: "Weight & Metabolism", href: "/collections/weight-management" },
  { label: "Hair & Skin", href: "/collections/hair-skin" },
  { label: "Hydration", href: "/collections/hydration" },
  { label: "Skin & Glow", href: "/collections/skin-glow" },
  { label: "Liver Care", href: "/collections/liver-care" },
  { label: "Sleep & Calm", href: "/collections/sleep-calm" },
  { label: "Immunity Booster", href: "/collections/immunity" }
];

export const getConcernBySlug = (slug) =>
  concernLinks.find((concern) => concern.href.endsWith(`/${slug}`));
