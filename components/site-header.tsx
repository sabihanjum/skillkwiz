"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full sticky top-0 left-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-2.5">
          {/* Brand Logo + SkillKwiz + Tagline */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={48}
              height={48}
              priority
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0"
            />
            <div className="flex flex-col leading-none">
              <span
                className="text-2xl sm:text-[32px] font-black tracking-tight text-[#69226F] leading-none"
                style={{
                  fontFamily:
                    '"Aardvark Cafe", "Rockwell", "Clarendon", Georgia, serif',
                }}
              >
                SkillKwiz
              </span>
              <span
                className="text-[11px] sm:text-[13px] font-medium text-black tracking-wide mt-0.5"
                style={{
                  fontFamily: '"GardensC", "Inter", Arial, sans-serif',
                }}
              >
                How much do you know?
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2 text-base transition-colors ${
                    isActive
                      ? "text-[#69226F] font-semibold"
                      : "text-[#272727] font-medium hover:text-[#69226F]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#69226F] to-[#f73c5c] transform origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#272727] p-2 rounded-md hover:bg-gray-100 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-3 border-t border-gray-100 bg-white">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-2.5 text-base w-full text-center transition-colors ${
                    isActive
                      ? "text-[#69226F] font-semibold bg-purple-50/60"
                      : "text-[#272727] hover:text-[#69226F]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
