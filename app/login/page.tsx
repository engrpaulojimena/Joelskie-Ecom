import type { Metadata } from "next";
import Link from "next/link";
import { LogIn } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to your Joelski Computer Trading account.",
};

export default function LoginPage() {
  return (
    <>
      <PageHeader title="Welcome back" crumbs={[{ href: "/login", label: "Login" }]} />
      <section className="bg-slate-50/60">
        <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
          <form className="space-y-5 rounded-xl2 border border-slate-100 bg-white p-8 shadow-card sm:p-9">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <LogIn className="h-5 w-5" strokeWidth={2} />
              </span>
              <h1 className="mt-4 font-display text-lg font-semibold text-slate-900">Sign in to your account</h1>
              <p className="mt-1 text-xs text-slate-500">Welcome back — enter your details below.</p>
            </div>

            <div>
              <label className="form-label">Email</label>
              <input required type="email" placeholder="you@email.com" className="input-field" />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input required type="password" placeholder="••••••••" className="input-field" />
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-500">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300 text-brand focus:ring-brand/30" />
                Remember me
              </label>
              <a href="#" className="font-semibold text-brand transition-colors hover:text-brand-dim">
                Forgot password?
              </a>
            </div>
            <button type="submit" className="btn-primary w-full">
              Log In
            </button>
            <p className="text-center text-xs text-slate-500">
              New here?{" "}
              <Link href="/register" className="font-semibold text-brand transition-colors hover:text-brand-dim">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
