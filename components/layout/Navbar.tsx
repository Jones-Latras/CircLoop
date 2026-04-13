"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "How It Works", href: "#architecture" },
  { label: "Modules", href: "#modules" },
  { label: "Impact", href: "#impact" },
  { label: "Tech Stack", href: "#tech" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass-strong py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#" className="group flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal/30 bg-teal/20 transition-colors group-hover:bg-teal/30">
            <span className="text-sm font-bold text-teal">CL</span>
          </div>
          <span className="font-display text-xl font-bold text-offwhite">
            Circ<span className="text-teal">Loop</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ash transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" size="sm" href="#modules">
            Explore Platform
          </Button>
        </div>

        <button
          className="p-2 text-offwhite md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="glass-strong mx-4 mt-2 flex flex-col gap-3 rounded-xl p-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-ash transition-colors hover:text-teal"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" size="sm" href="#modules">
            Explore Platform
          </Button>
        </div>
      )}
    </nav>
  );
}
