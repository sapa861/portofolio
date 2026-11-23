import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Mail, MapPin, Sparkles, Terminal, Code2 } from "lucide-react";
import FloatingToolBadge from "./FloatingToolBadge";
import { JavaScriptLogo, FigmaLogo, LaravelLogo, PhpLogo, UiUxLogo, WebDevLogo } from "./ToolLogos";

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-4 pb-16 md:pt-6 md:pb-24 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00A6B8]/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#42C8E5]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Main Elevated Navy Panel (85-90% viewport width) */}
      <div className="w-[92%] max-w-7xl mx-auto rounded-3xl border border-white/10 bg-[#031E2C]/90 shadow-2xl shadow-[#001721]/80 backdrop-blur-xl relative overflow-hidden">
        {/* Subtle decorative grid overlay and radial spotlight */}
        <div className="absolute inset-0 ocean-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[550px] h-[550px] ocean-radial-light opacity-80 pointer-events-none" />

        {/* Panel Content Layout: Left 55%, Right 45% */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 sm:p-12 lg:p-16 min-h-[640px] lg:min-h-[720px]">
          
          {/* Left Column: Content (~55%) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            
            {/* Small Eyebrow Badge & Location */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#42C8E5]" />
                PORTFOLIO / 2026
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#B4C4CE] font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42C8E5] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A6B8]"></span>
                </span>
                <MapPin className="w-3.5 h-3.5 text-[#7D929F]" />
                Tasikmalaya, West Java, ID
              </span>
            </div>

            {/* Main Name & Headlines */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F7FA] leading-[1.08]">
                Saparudin Buhori
              </h1>
              <div className="pt-1">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#42C8E5] tracking-tight">
                  Informatics Educator
                </p>
                <p className="text-lg sm:text-xl text-[#B4C4CE] font-light mt-1">
                  Web Developer &amp; UI/UX Enthusiast
                </p>
              </div>
            </div>

            {/* Introduction Paragraphs */}
            <div className="space-y-3 max-w-xl">
              <p className="text-sm sm:text-base leading-relaxed text-[#B4C4CE]">
                Saya adalah seorang pendidik di bidang Informatika dan Rekayasa Perangkat Lunak yang memiliki ketertarikan pada pengembangan web, desain antarmuka, dan teknologi digital. Saya percaya bahwa setiap hal besar berawal dari langkah kecil, proses belajar, eksperimen, dan konsistensi.
              </p>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#83D8E8] border-l-2 border-[#42C8E5] pl-3 py-0.5">
                &ldquo;Teaching, designing, learning, and building digital experiences.&rdquo;
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#42C8E5] text-[#031E2C] font-semibold text-sm tracking-wide shadow-lg shadow-[#42C8E5]/20 hover:bg-[#83D8E8] hover:shadow-[#42C8E5]/35 hover:-translate-y-0.5 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#082A38] text-[#F5F7FA] border border-white/10 hover:border-[#42C8E5]/50 hover:bg-[#0c3647] font-medium text-sm tracking-wide transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#42C8E5] focus-visible:outline-none"
              >
                <Mail className="w-4 h-4 text-[#42C8E5]" />
                <span>Let&apos;s Connect</span>
              </Link>
            </div>

            {/* Quick Status / Ethos Footer */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-6 text-xs text-[#7D929F]">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#00A6B8]" />
                <span>RPL Educator &amp; Tech Mentor</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00A6B8]" />
                <span>Modern Web &amp; UI Stack</span>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait Presentation & Floating Labels (~45%) */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
            
            {/* Floating Software Labels positioned around the portrait */}
            <FloatingToolBadge
              label="JavaScript"
              icon={<JavaScriptLogo className="w-3.5 h-3.5" />}
              className="-top-2 left-4 md:left-2"
              animationClass="animate-float-1"
              rotation="-rotate-3"
            />
            <FloatingToolBadge
              label="Figma"
              icon={<FigmaLogo className="w-3 h-3.5" />}
              className="top-12 -right-2 md:right-4"
              animationClass="animate-float-2"
              rotation="rotate-6"
            />
            <FloatingToolBadge
              label="Laravel"
              icon={<LaravelLogo className="w-3.5 h-3.5" />}
              className="bottom-28 -left-3 md:left-2"
              animationClass="animate-float-3"
              rotation="rotate-3"
            />
            <FloatingToolBadge
              label="PHP"
              icon={<PhpLogo className="w-4 h-3" />}
              className="bottom-10 right-4 md:right-8"
              animationClass="animate-float-4"
              rotation="-rotate-4"
            />
            <FloatingToolBadge
              label="UI / UX"
              icon={<UiUxLogo className="w-3.5 h-3.5" />}
              className="top-1/2 -right-4 hidden sm:flex"
              animationClass="animate-float-1"
              rotation="-rotate-2"
            />
            <FloatingToolBadge
              label="Web Development"
              icon={<WebDevLogo className="w-3.5 h-3.5" />}
              className="-bottom-4 left-1/4 hidden sm:flex"
              animationClass="animate-float-2"
              rotation="rotate-2"
            />

            {/* Central Portrait Visual Frame */}
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-[#42C8E5]/30 via-[#00A6B8]/10 to-transparent border border-white/15 shadow-2xl shadow-black/60 group">
              
              {/* Inner container with deep ocean dark styling */}
              <div className="w-full h-full rounded-[22px] bg-gradient-to-b from-[#082A38] to-[#002B3A] overflow-hidden relative flex flex-col items-center justify-between p-6">
                
                {/* Decorative water ripple circles in portrait backdrop */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                  <div className="w-64 h-64 rounded-full border border-[#42C8E5] animate-ping" style={{ animationDuration: "8s" }} />
                  <div className="w-48 h-48 rounded-full border border-[#00A6B8]" />
                </div>

                {/* Center Portrait with Glowing Border */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center space-y-4">
                  <div className="relative">
                    {/* Glowing ring around portrait */}
                    <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#00A6B8] via-[#42C8E5] to-[#83D8E8] p-[3px] shadow-2xl shadow-[#42C8E5]/30 group-hover:shadow-[#42C8E5]/50 transition-all duration-300">
                      <div className="w-full h-full rounded-full bg-[#031E2C] overflow-hidden relative">
                        <Image
                          src="/saparudin-buhori.jpg"
                          alt="Saparudin Buhori — Informatics Educator & Web Developer"
                          fill
                          sizes="(max-width: 640px) 160px, 200px"
                          className="object-cover object-top scale-105 transition-transform duration-500 group-hover:scale-110"
                          priority
                        />
                      </div>
                    </div>

                    {/* Verified badge icon */}
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#00A6B8] border-2 border-[#031E2C] flex items-center justify-center shadow-lg">
                      <span className="text-[#031E2C] text-xs font-bold">✓</span>
                    </div>
                  </div>

                  {/* Clean identity subtitle */}
                  <div className="space-y-1">
                    <p className="text-base sm:text-lg font-bold text-[#F5F7FA] tracking-tight">Saparudin Buhori</p>
                    <p className="text-xs text-[#42C8E5] font-medium font-mono">RPL Teacher &amp; Front-End Dev</p>
                  </div>
                </div>

                {/* Bottom Portrait Status Bar */}
                <div className="relative z-10 w-full bg-[#031E2C]/80 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
                  <p className="text-[11px] text-[#B4C4CE] font-mono">
                    <span className="text-[#42C8E5]">●</span> Active Educator &amp; Builder
                  </p>
                  <p className="text-[10px] text-[#7D929F] mt-0.5">
                    Tasikmalaya, Indonesia
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
