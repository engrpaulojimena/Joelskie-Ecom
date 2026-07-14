"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PlaceholderArt, { IconKey } from "@/components/PlaceholderArt";
import { products } from "@/lib/data";

const CATEGORY_ICON: Record<string, IconKey> = {
  "graphics-cards": "gpu",
  "power-supply": "psu",
  mice: "mouse",
};

const initialItems = [
  { product: products[2], qty: 1 },
  { product: products[7], qty: 1 },
  { product: products[8], qty: 2 },
];

export default function CartClient() {
  const [items, setItems] = useState(initialItems);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.product.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it
        )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.product.id !== id));
  };

  const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
  const shipping = subtotal > 0 ? 150 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <PageHeader title="Shopping Cart" crumbs={[{ href: "/cart", label: "Cart" }]} />
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
              <ShoppingBag className="h-10 w-10 text-slate-300" />
              <p className="font-display text-lg font-semibold text-slate-900">
                Your cart is empty
              </p>
              <Link href="/products" className="btn-primary mt-2">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
              <div className="divide-y divide-slate-100 rounded-xl2 border border-slate-100 bg-white shadow-card">
                {items.map((it) => (
                  <div key={it.product.id} className="flex items-center gap-4 p-4 transition-colors duration-200 hover:bg-slate-50/60 sm:p-5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-100">
                      <PlaceholderArt
                        icon={CATEGORY_ICON[it.product.category] ?? "accessory"}
                        className="h-full w-full"
                        iconClassName="h-9 w-9"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                        {it.product.brand}
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-slate-900">
                        {it.product.name}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900">
                        ₱{it.product.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
                      <button
                        onClick={() => updateQty(it.product.id, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-brand active:scale-95"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">{it.qty}</span>
                      <button
                        onClick={() => updateQty(it.product.id, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-brand active:scale-95"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(it.product.id)}
                      aria-label="Remove item"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-all duration-150 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>

              <aside className="panel h-fit p-6 lg:sticky lg:top-24">
                <p className="font-display text-base font-semibold text-slate-900">
                  Order Summary
                </p>
                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>₱{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span>₱{shipping.toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-4 flex justify-between border-t border-slate-200 pt-4">
                  <span className="font-display text-sm font-semibold text-slate-900">Total</span>
                  <span className="font-display text-xl font-bold text-brand">
                    ₱{total.toLocaleString()}
                  </span>
                </div>
                <Link href="/checkout" className="btn-primary mt-6 w-full">
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
