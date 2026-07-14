"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Search, User, Heart, ShoppingCart, ChevronDown, X } from "lucide-react";

const CATEGORY_FILTERS = [
  "All Categories",
  "Processors",
  "Graphics Cards",
  "Motherboards",
  "Memory (RAM)",
  "Storage",
  "Power Supply",
  "Peripherals",
];

export default function Header() {
  const [filter, setFilter] = useState(CATEGORY_FILTERS[0]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  return (
    <div className="w-full border-b border-white/10 bg-[#080a10] text-white shadow-[0_18px_50px_-34px_rgba(0,0,0,0.95)]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3.5 sm:gap-5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#14b8a6]/45 shadow-[0_0_0_5px_rgba(20,184,166,0.08)] transition-all duration-300 group-hover:ring-[#2dd4bf] sm:h-11 sm:w-11">
            <Image
              src="/images/joelski-logo-official.png"
              alt="Joelskie Computer Trading Inc"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[14px] font-bold tracking-tight text-white sm:text-[16px]">
              JOELSKIE
            </span>
            <span className="mt-1 truncate text-[7.5px] uppercase tracking-[0.18em] text-[#14b8a6] sm:text-[9px] sm:tracking-[0.24em]">
              Computer Trading
            </span>
          </span>
        </Link>

        <div
          className={`hidden min-w-0 flex-1 items-center rounded-xl border transition-all duration-200 md:flex ${
            focused
              ? "border-[#14b8a6]/70 bg-white/[0.08] shadow-[0_0_0_4px_rgba(20,184,166,0.12)]"
              : "border-white/10 bg-white/[0.045] hover:border-white/18"
          }`}
        >
          <div className="relative shrink-0" ref={dropRef}>
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className="flex h-11 items-center gap-1.5 border-r border-white/10 px-4 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              <span className="max-w-[112px] truncate">{filter}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${filterOpen ? "rotate-180 text-[#2dd4bf]" : ""}`} />
            </button>
            {filterOpen && (
              <ul className="absolute left-0 top-[calc(100%+8px)] z-50 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#10141f] py-1.5 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.9)]">
                {CATEGORY_FILTERS.map((c) => (
                  <li key={c}>
                    <button
                      onClick={() => {
                        setFilter(c);
                        setFilterOpen(false);
                      }}
                      className={`block w-full px-4 py-2.5 text-left text-xs transition-colors ${
                        filter === c
                          ? "bg-[#14b8a6]/12 font-medium text-[#2dd4bf]"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative flex min-w-0 flex-1 items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Search GPUs, processors, motherboards..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="mr-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-400 transition-all hover:bg-white/20 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            aria-label="Search"
            className="m-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14b8a6] text-[#080a10] shadow-[0_8px_18px_-10px_rgba(20,184,166,0.85)] transition-all hover:bg-[#2dd4bf] active:scale-95"
          >
            <Search className="h-[14px] w-[14px]" />
          </button>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Link
            href="/login"
            className="hidden items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-300 transition-all hover:bg-white/[0.07] hover:text-white sm:flex"
          >
            <User className="h-[15px] w-[15px]" />
            <span className="whitespace-nowrap">Sign In</span>
          </Link>

          {[
            { href: "/wishlist", label: "Wishlist", count: "3", Icon: Heart },
            { href: "/cart", label: "Shopping cart", count: "2", Icon: ShoppingCart },
          ].map(({ href, label, count, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-all hover:bg-white/[0.07] hover:text-[#2dd4bf] active:scale-95"
            >
              <Icon className="h-[16px] w-[16px]" />
              <span className="absolute right-1 top-1 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-[#14b8a6] text-[9px] font-bold leading-none text-[#080a10]">
                {count}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.06] px-4 pb-3 pt-2.5 md:hidden">
        <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.05] transition-all focus-within:border-[#14b8a6]/60 focus-within:bg-white/[0.08]">
          <input
            type="text"
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full min-w-0 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            aria-label="Search"
            className="m-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14b8a6] text-[#080a10] transition-all hover:bg-[#2dd4bf]"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
