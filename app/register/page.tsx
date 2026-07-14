import type { Metadata } from "next";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a Joelski Computer Trading account.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHeader title="Create your account" crumbs={[{ href: "/register", label: "Register" }]} />
      <section className="bg-slate-50/60">
        <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
          <form className="space-y-5 rounded-xl2 border border-slate-100 bg-white p-8 shadow-card sm:p-9">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <UserPlus className="h-5 w-5" strokeWidth={2} />
              </span>
              <h1 className="mt-4 font-display text-lg font-semibold text-slate-900">Create your account</h1>
              <p className="mt-1 text-xs text-slate-500">Join thousands of builders across the Philippines.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">First Name</label>
                <input required type="text" placeholder="Juan" className="input-field" />
              </div>
              <div>
                <label className="form-label">Last Name</label>
                <input required type="text" placeholder="Dela Cruz" className="input-field" />
              </div>
            </div>
            <div>
              <label className="form-label">Email</label>
              <input required type="email" placeholder="you@email.com" className="input-field" />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input required type="password" placeholder="••••••••" className="input-field" />
            </div>
            <label className="flex items-start gap-2 text-xs text-slate-500">
              <input required type="checkbox" className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-brand focus:ring-brand/30" />
              I agree to the Terms of Service and Privacy Policy.
            </label>
            <button type="submit" className="btn-primary w-full">
              Create Account
            </button>
            <p className="text-center text-xs text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-brand transition-colors hover:text-brand-dim">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
