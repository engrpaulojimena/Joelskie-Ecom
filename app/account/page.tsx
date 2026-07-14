import type { Metadata } from "next";
import { Package, Heart, MapPin, Settings, LogOut } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Joelski Computer Trading account, orders, and saved details.",
};

const MENU = [
  { icon: Package, label: "Order History", active: true },
  { icon: Heart, label: "Wishlist", active: false },
  { icon: MapPin, label: "Addresses", active: false },
  { icon: Settings, label: "Account Settings", active: false },
];

const ORDERS = [
  { id: "#JCT-10245", date: "July 2, 2026", status: "Delivered", total: "₱18,990" },
  { id: "#JCT-10198", date: "June 21, 2026", status: "Shipped", total: "₱5,990" },
  { id: "#JCT-10122", date: "June 3, 2026", status: "Processing", total: "₱2,650" },
];

const STATUS_STYLE: Record<string, string> = {
  Delivered: "bg-signal/10 text-signal",
  Shipped: "bg-brand/10 text-brand",
  Processing: "bg-amber-100 text-amber-600",
};

export default function AccountPage() {
  return (
    <>
      <PageHeader title="My Account" crumbs={[{ href: "/account", label: "My Account" }]} />
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
            <aside className="h-fit space-y-1 rounded-xl2 border border-slate-100 bg-white p-2 shadow-card lg:sticky lg:top-24">
              {MENU.map((m) => (
                <button
                  key={m.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    m.active
                      ? "bg-brand text-white shadow-[0_4px_14px_-4px_rgba(59,91,255,0.45)]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <m.icon className="h-4.5 w-4.5" />
                  {m.label}
                </button>
              ))}
              <div className="my-1 h-px bg-slate-100" />
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition-colors duration-200 hover:bg-red-50">
                <LogOut className="h-4.5 w-4.5" />
                Log Out
              </button>
            </aside>

            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900">
                Order History
              </h2>
              <div className="mt-6 overflow-hidden rounded-xl2 border border-slate-100 shadow-card">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Order</th>
                      <th className="px-5 py-3.5 font-semibold">Date</th>
                      <th className="px-5 py-3.5 font-semibold">Status</th>
                      <th className="px-5 py-3.5 text-right font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ORDERS.map((o) => (
                      <tr key={o.id} className="transition-colors duration-150 hover:bg-slate-50/70">
                        <td className="px-5 py-4 font-mono text-xs text-slate-600">{o.id}</td>
                        <td className="px-5 py-4 text-slate-500">{o.date}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[o.status]}`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right font-semibold text-slate-900">{o.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
