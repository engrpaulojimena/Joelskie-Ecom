import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Joelski Computer Trading Inc. for orders, warranty claims, or general questions.",
};

const DETAILS = [
  { icon: MapPin, label: "Store Address", value: "Quezon City, Metro Manila, Philippines" },
  { icon: Phone, label: "Phone", value: "+63 900 000 0000" },
  { icon: Mail, label: "Email", value: "support@joelski.ph" },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 9:00 AM – 6:00 PM" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="We're here to help"
        title="Contact Us"
        description="Questions about an order, a warranty claim, or a build? Send us a message."
        crumbs={[{ href: "/contact", label: "Contact Us" }]}
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Get in touch
            </h2>
            <div className="mt-6 space-y-5">
              {DETAILS.map((d) => (
                <div
                  key={d.label}
                  className="group flex items-start gap-3.5 rounded-xl p-2.5 -m-2.5 transition-colors duration-200 hover:bg-slate-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-all duration-200 group-hover:bg-brand group-hover:text-white">
                    <d.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">{d.label}</p>
                    <p className="text-sm font-medium text-slate-800">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
