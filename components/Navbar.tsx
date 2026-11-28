"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon, InstagramIcon } from "./SocialIcons";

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
          className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-300 border ${
            scrolled
              ? "bg-[#031E2C]/90 backdrop-blur-md border-white/10 shadow-xl shadow-black/20"
              : "bg-[#031E2C]/60 backdrop-blur-sm border-white/5"
          }`}
        >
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

          {/* Social Icons in exact requested order: GitHub -> LinkedIn -> Instagram */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://github.com/sapa861"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10 hover:border-[#42C8E5]/50 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/saparudin-buhori-6248841a3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10 hover:border-[#42C8E5]/50 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/saparudin_buhori/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="p-2 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10 hover:border-[#42C8E5]/50 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Label */}
          <span className="md:hidden text-xs font-mono font-semibold tracking-wider text-[#42C8E5]">
            MENU
          </span>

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
          className="md:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-2xl bg-[#031E2C]/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="flex flex-col gap-2">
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
          </div>

          {/* Mobile Social Links */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-center gap-3">
            <a
              href="https://github.com/sapa861"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/saparudin-buhori-6248841a3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/saparudin_buhori/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="p-2.5 rounded-xl bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/10"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
