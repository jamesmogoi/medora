import ProductView from "./ProductView";

// Every product slug linked from the shop, homepage and cart. A static export
// (GitHub Pages) can only serve product pages that are listed here.
const slugs = [
  "shopper-tote-olive",
  "shopper-tote-tan",
  "lune-bag-brown",
  "mini-cream",
  "crossbody-burgundy",
  "bucket-sand",
  "shoulder-olive",
  "mini-lune-tan",
  "fold-cream",
  "zip-tote-brown",
  "day-bag-olive",
  "evening-black",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default function ProductPage() {
  return <ProductView />;
}
