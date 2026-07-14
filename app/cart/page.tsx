import type { Metadata } from "next";
import CartClient from "./CartClient";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the items in your Joelski Computer Trading cart.",
};

export default function CartPage() {
  return <CartClient />;
}
