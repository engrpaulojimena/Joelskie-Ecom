import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse the full Joelski Computer Trading catalog of genuine PC parts.",
};

export default function ProductsPage() {
  return <ProductsClient />;
}
