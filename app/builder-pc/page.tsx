import type { Metadata } from "next";
import BuilderClient from "./BuilderClient";

export const metadata: Metadata = {
  title: "PC Builder",
  description: "Pick your parts and build a custom PC with Joelski Computer Trading's interactive builder.",
};

export default function BuilderPCPage() {
  return <BuilderClient />;
}
