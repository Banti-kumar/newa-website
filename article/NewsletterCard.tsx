"use client";
import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Globe, Home, Search } from "lucide-react";

const navItems = ["Home", "World", "Tech", "Business", "Culture"];

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "var(--background)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        {/* Logo */}
        <Link href="/">
          <h1 className="text-xl font-black tracking-tight">THE HERALD</h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm transition hover:opacity-70"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button className="rounded-full p-2 hover:bg-black/5">
            <Search size={18} />
          </button>

          <button
            className="
              rounded-full
              px-4
              py-2
              text-sm
              font-medium
              text-white
            "
            style={{
              background: "#e91e63",
            }}
          >
            Subscribe
          </button>
        </div>
      </div>
    </header>
  );
}
