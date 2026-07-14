import type { Metadata } from "next";
import { CreditCard, Truck, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order at Joelski Computer Trading.",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ href: "/checkout", label: "Checkout" }]} />
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-6">
              <div className="card-static p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Truck className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Shipping Details
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input placeholder="Full Name" className="input-field" />
                  <input placeholder="Phone Number" className="input-field" />
                  <input placeholder="Address" className="input-field sm:col-span-2" />
                  <input placeholder="City" className="input-field" />
                  <input placeholder="Postal Code" className="input-field" />
                </div>
              </div>

              <div className="card-static p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <CreditCard className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Payment Method
                  </h2>
                </div>
                <div className="mt-5 space-y-3">
                  {["Credit / Debit Card", "GCash", "Bank Transfer", "Cash on Delivery"].map((m) => (
                    <label
                      key={m}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/5 has-[:checked]:shadow-[0_0_0_1px_rgba(59,91,255,0.35)]"
                    >
                      <input type="radio" name="payment" className="h-4 w-4 text-brand focus:ring-brand/30" defaultChecked={m === "Credit / Debit Card"} />
                      {m}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <aside className="panel h-fit space-y-4 p-6 lg:sticky lg:top-24">
              <p className="font-display text-base font-semibold text-slate-900">
                Order Total
              </p>
              <div className="space-y-2.5 text-sm text-slate-600">
                <div className="flex justify-between"><span>Subtotal</span><span>₱46,660</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>₱150</span></div>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-4">
                <span className="font-display text-sm font-semibold text-slate-900">Total</span>
                <span className="font-display text-xl font-bold text-brand">₱46,810</span>
              </div>
              <button className="btn-primary w-full">
                Place Order
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secured, encrypted checkout
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
