"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/brand-logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const publishHeight = () => {
      const gap = 16;
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${header.offsetHeight + gap}px`
      );
    };

    publishHeight();
    const observer = new ResizeObserver(publishHeight);
    observer.observe(header);
    window.addEventListener("resize", publishHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", publishHeight);
    };
  }, [isMenuOpen]);

  const linkClass = (href: string) => {
    const active = pathname === href;
    return `relative whitespace-nowrap px-2 py-2 text-sm transition-colors lg:px-3 lg:text-base ${
      active ? "font-semibold text-yellow-300" : "text-white hover:text-yellow-200"
    }`;
  };

  return (
    <header ref={headerRef} className="fixed left-0 top-0 z-50 w-full">
      <nav className="mx-auto w-full max-w-6xl rounded-b-3xl bg-[#335f92] text-white shadow-md">
        <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-4">
          <Link href="/" className="min-w-0 shrink" onClick={closeMenu} aria-label="SkillKwiz home">
            <BrandLogo />
          </Link>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/services?mode=signup"
              className="ml-2 inline-flex items-center rounded-full bg-[#f6c648] px-4 py-2 text-sm font-semibold text-[#1a1a1a] transition hover:bg-[#ffe08a]"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {isMenuOpen && (
          <div className="flex flex-col items-stretch gap-1 border-t border-white/15 px-4 py-3 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-center text-base text-white hover:bg-white/10"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/services?mode=signup"
              className="mt-1 rounded-full bg-[#f6c648] px-4 py-3 text-center text-base font-semibold text-[#1a1a1a]"
              onClick={closeMenu}
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
