"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "./SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#001E2C] py-12 text-sm text-[#7D929F]">
      <div className="w-[92%] max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Motto */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <Link
            href="#hero"
            className="font-mono font-bold text-base text-[#F5F7FA] hover:text-[#42C8E5] transition-colors"
          >
            Saparudin Buhori
          </Link>
          <span className="hidden sm:inline text-white/20">•</span>
          <span className="text-xs text-[#B4C4CE]">
            &ldquo;Semua Hal Besar Berawal Dari Yang Terkecil&rdquo;
          </span>
        </div>

        {/* Small Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#B4C4CE]">
          <Link href="#hero" className="hover:text-[#42C8E5] transition-colors">
            Home
          </Link>
          <Link href="#about" className="hover:text-[#42C8E5] transition-colors">
            About
          </Link>
          <Link href="#experience" className="hover:text-[#42C8E5] transition-colors">
            Experience
          </Link>
          <Link href="#skills" className="hover:text-[#42C8E5] transition-colors">
            Skills
          </Link>
          <Link href="#projects" className="hover:text-[#42C8E5] transition-colors">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-[#42C8E5] transition-colors">
            Contact
          </Link>
        </div>

        {/* Socials & Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/saparudin-buhori-6248841a3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-lg bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/saparudin_buhori/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Profile"
            className="p-2 rounded-lg bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:saparudinbuhori@gmail.com"
            aria-label="Send Email"
            className="p-2 rounded-lg bg-[#082A38] text-[#B4C4CE] hover:text-[#42C8E5] border border-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
          >
            <Mail className="w-4 h-4" />
          </a>
          
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-lg bg-[#00A6B8]/20 text-[#42C8E5] hover:bg-[#42C8E5] hover:text-[#031E2C] border border-[#42C8E5]/30 transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Bottom Legal / Signature line */}
      <div className="w-[92%] max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7D929F] gap-2">
        <p>Saparudin Buhori © 2026. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed &amp; Built with curiosity.
        </p>
      </div>
    </footer>
  );
}
