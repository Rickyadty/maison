"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  links: ReadonlyArray<{ label: string; href: string }>;
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Buka menu"
        aria-expanded={open}
        aria-controls="mobile-drawer"
        onClick={() => setOpen(true)}
        className="cursor-pointer p-1 md:hidden"
      >
        <Menu size={22} />
      </button>
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/45 transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        id="mobile-drawer"
        aria-label="Menu seluler"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(82vw,340px)] flex-col gap-6 bg-ivory px-8 pt-24 font-display text-3xl transition-transform duration-500",
          open ? "translate-x-0 shadow-2xl" : "translate-x-full",
        )}
      >
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 cursor-pointer"
        >
          <X size={24} />
        </button>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </aside>
    </>
  );
}
