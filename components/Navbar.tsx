"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <div className="w-[92%] max-w-7xl mx-auto pt-4 pb-2">
        <nav
          aria-label="Main Navigation"
          className={`flex items-center justify-between px-6 py-3.5 rounded-2xl transition-all duration-300 border ${
            scrolled
              ? "bg-[#031E2C]/90 backdrop-blur-md border-white/10 shadow-xl shadow-black/20"
              : "bg-[#031E2C]/60 backdrop-blur-sm border-white/5"
          }`}
        >
          {/* Logo */}
          <Link
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="group flex items-center gap-1.5 text-lg font-semibold tracking-tight text-[#F5F7FA] transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none rounded-md"
          >
            <span className="font-mono text-[#42C8E5]">&lt;</span>
            <span className="group-hover:text-white transition-colors">S.Buhori</span>
            <span className="font-mono text-[#42C8E5]">/&gt;</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#42C8E5] ml-0.5 animate-pulse" />
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider rounded-lg transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none ${
                    isActive
                      ? "text-[#42C8E5] bg-[#42C8E5]/10 font-semibold"
                      : "text-[#B4C4CE] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Action / Connect button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-xl bg-[#00A6B8]/20 hover:bg-[#00A6B8]/30 text-[#42C8E5] border border-[#42C8E5]/30 hover:border-[#42C8E5] transition-all duration-200 shadow-sm focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#B4C4CE] hover:text-white hover:bg-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#42C8E5]" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="md:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-2xl bg-[#031E2C]/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                  isActive
                    ? "text-[#42C8E5] bg-[#42C8E5]/10 font-semibold"
                    : "text-[#B4C4CE] hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-white/10">
            <Link
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold rounded-xl bg-[#42C8E5] text-[#031E2C] hover:bg-[#83D8E8] transition-colors"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
