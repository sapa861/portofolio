"use client";

import { useState } from "react";
import { Mail, MapPin, ArrowUpRight, Copy, Check, Send } from "lucide-react";
import { LinkedInIcon, InstagramIcon, GitHubIcon } from "./SocialIcons";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "saparudinbuhori@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[#002B3A]/60">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
            06 / CONTACT
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="text-sm sm:text-base text-[#B4C4CE] mt-3 max-w-2xl leading-relaxed">
            Terbuka untuk kolaborasi, diskusi, proyek pengembangan web, pendidikan, teknologi, dan ide kreatif lainnya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Direct Contact Card (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#031E2C]/90 border border-white/10 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden backdrop-blur-md">
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-[#42C8E5]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[#83D8E8] font-semibold">
                Direct Communication
              </span>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                  Punya pertanyaan seputar edukasi, kurikulum RPL, atau kolaborasi web?
                </h3>
                <p className="text-sm text-[#B4C4CE] mt-2 leading-relaxed">
                  Jangan ragu untuk mengirimkan pesan secara langsung melalui surel atau terhubung lewat media profesional.
                </p>
              </div>

              {/* Email Box with Copy & Send Buttons */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#082A38] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#00A6B8]/20 border border-[#42C8E5]/30 flex items-center justify-center text-[#42C8E5] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#7D929F] block">Primary Email</span>
                    <span className="text-sm sm:text-base font-semibold text-[#F5F7FA] font-mono">
                      {email}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#031E2C] hover:bg-[#0c3647] text-xs font-medium text-[#B4C4CE] hover:text-[#F5F7FA] border border-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#42C8E5]" />
                        <span className="text-[#42C8E5]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#7D929F]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${email}?subject=Halo%20Saparudin%20Buhori%20-%20Diskusi%20%2F%20Kolaborasi`}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#42C8E5] hover:bg-[#83D8E8] text-xs font-semibold text-[#031E2C] shadow-md shadow-[#42C8E5]/20 transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  >
                    <span>Send Email</span>
                    <Send className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Location Badge */}
              <div className="flex items-center gap-2.5 text-xs text-[#B4C4CE]">
                <MapPin className="w-4 h-4 text-[#42C8E5]" />
                <span>Bandung, Jawa Barat, Indonesia</span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#7D929F]">
              <span>RESPONSE TIME // 1-2 BUSINESS DAYS</span>
              <span className="text-[#42C8E5]">OPEN TO INQUIRIES</span>
            </div>
          </div>

          {/* Social Links & Professional Networks (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            
            {/* GitHub Card */}
            <a
              href="https://github.com/sapa861"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/50 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#082A38] border border-white/10 flex items-center justify-center text-[#42C8E5] group-hover:scale-105 transition-transform">
                  <GitHubIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#42C8E5] transition-colors">
                    GitHub
                  </h4>
                  <p className="text-xs text-[#7D929F] mt-0.5">
                    @sapa861 — Repositories &amp; Code
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#7D929F] group-hover:text-[#42C8E5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/saparudin-buhori-6248841a3"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/50 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#082A38] border border-white/10 flex items-center justify-center text-[#42C8E5] group-hover:scale-105 transition-transform">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#42C8E5] transition-colors">
                    LinkedIn
                  </h4>
                  <p className="text-xs text-[#7D929F] mt-0.5">
                    Connect professionally &amp; view network
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#7D929F] group-hover:text-[#42C8E5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/saparudin_buhori/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/50 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#082A38] border border-white/10 flex items-center justify-center text-[#00A6B8] group-hover:scale-105 transition-transform">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#42C8E5] transition-colors">
                    Instagram
                  </h4>
                  <p className="text-xs text-[#7D929F] mt-0.5">
                    @saparudin_buhori
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#7D929F] group-hover:text-[#42C8E5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* Quick Note Card */}
            <div className="p-5 rounded-2xl bg-[#082A38]/60 border border-white/5 space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#83D8E8]">
                Discussion Topics
              </span>
              <p className="text-xs text-[#B4C4CE] leading-relaxed">
                Membahas pengembangan kurikulum RPL, inovasi metode pembelajaran coding di sekolah kejuruan, arsitektur antarmuka web, atau ide proyek edukasi.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
