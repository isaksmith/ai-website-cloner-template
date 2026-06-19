"use client";

import Link from "next/link";
import { useState } from "react";
import { headerCtas, navItems } from "@/data/home-content";
import { DevinLogo } from "@/components/icons";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="fixed inset-x-0 top-[3.75vh] z-[9993] transition-colors duration-500">
      <div className="devin-container">
        <div className="flex h-[45px] items-center justify-between">
          <Link href="/" className="relative z-[100000] mx-[43px] block shrink-0">
            <DevinLogo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-base text-devin-black transition-colors hover:text-devin-primary"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="rounded-md px-3 py-2 text-base text-devin-black transition-colors hover:text-devin-primary"
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                  </button>
                )}
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 top-full min-w-[200px] rounded-lg border border-devin-primary-04 bg-devin-white py-2 shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href ?? "#"}
                        className="block px-4 py-2 text-sm text-devin-black transition-colors hover:bg-devin-primary-05 hover:text-devin-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {headerCtas.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={cn(
                  cta.variant === "primary"
                    ? "devin-btn-blue text-sm"
                    : "px-4 py-2 text-base text-devin-black transition-colors hover:text-devin-primary",
                )}
              >
                {cta.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-devin-black" />
              <span className="block h-0.5 w-5 bg-devin-black" />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-0 z-[9992] bg-devin-white pt-24 lg:hidden">
          <div className="devin-container flex flex-col gap-4">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.href ? (
                  <Link href={item.href} className="block py-2 text-lg" onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <p className="py-2 text-lg font-medium">{item.label}</p>
                    {item.children?.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href ?? "#"}
                        className="block py-1 pl-4 text-base text-devin-gray"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </>
                )}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-devin-primary-04 pt-4">
              {headerCtas.map((cta) => (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className={cta.variant === "primary" ? "devin-btn-blue text-center" : "py-2 text-center"}
                  onClick={() => setMobileOpen(false)}
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
