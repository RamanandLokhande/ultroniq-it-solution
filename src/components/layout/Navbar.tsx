"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS } from "@/data/ultroniq-data";
import { cn } from "@/lib/utils";
import { UltroniqLogo } from "@/components/common/UltroniqLogo";
import { ButtonLink } from "@/components/common/Button";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [dropdownState, setDropdownState] = React.useState<{
    label: string;
    pathname: string;
  } | null>(null);
  const [mobileMenuPathname, setMobileMenuPathname] = React.useState<
    string | null
  >(null);
  const navRef = React.useRef<HTMLElement | null>(null);

  const openDropdown =
    dropdownState?.pathname === pathname ? dropdownState.label : null;
  const mobileOpen = mobileMenuPathname === pathname;

  const setOpenDropdown = React.useCallback(
    (updater: string | null | ((prev: string | null) => string | null)) => {
      setDropdownState((prevState) => {
        const currentLabel =
          prevState?.pathname === pathname ? prevState.label : null;
        const nextLabel =
          typeof updater === "function" ? updater(currentLabel) : updater;
        return nextLabel ? { label: nextLabel, pathname } : null;
      });
    },
    [pathname]
  );

  const setMobileOpen = React.useCallback(
    (open: boolean) => {
      setMobileMenuPathname(open ? pathname : null);
    },
    [pathname]
  );

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [setOpenDropdown]);

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <UltroniqLogo />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="inline-flex items-center">
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-expanded={isOpen}
                      aria-label={`${item.label} menu`}
                      className={cn(
                        "-ml-2 inline-flex h-8 w-6 items-center justify-center rounded-md transition-colors",
                        isActive
                          ? "text-blue-700"
                          : "text-slate-500 hover:text-slate-950"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-2 w-80"
                      >
                        <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-950/5">
                          <div className="mb-1 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            {item.label}
                          </div>
                          <ul className="space-y-0.5">
                            {item.children?.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50 group"
                                >
                                  <span className="block text-sm font-medium text-slate-900 group-hover:text-blue-700">
                                    {child.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                    {child.description}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <ButtonLink href="/contact" variant="primary" size="sm">
                Get in Touch
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
