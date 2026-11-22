"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Database, 
  BrainCircuit, 
  Bus, 
  Trash2, 
  ExternalLink, 
  Eye, 
  X, 
  Camera, 
  CheckCircle2, 
  Layers,
  Maximize2
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  projectType: string;
  description: string;
  technologies: string[];
  icon: React.ElementType;
  accentColor: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  proofType: string;
  isFeatured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "inventory-management",
    title: "Inventory Management Application (INVENBS)",
    category: "Web Application / Database",
    projectType: "Web Application System",
    description:
      "Aplikasi inventaris barang yang berfokus pada efisiensi pengelolaan data, pemantauan stok real-time, dan kemudahan manajemen inventaris berbasis web.",
    technologies: ["PHP", "MySQL", "Web Development", "Database Architecture", "Bootstrap UI"],
    icon: Database,
    accentColor: "#42C8E5",
    image: "/projects/inventory-app.jpg",
    imageAlt: "Tangkapan Layar Aplikasi Inventaris Barang INVENBS",
    imageCaption: "Antarmuka Dashboard INVENBS — Ringkasan data barang, perolehan, ruangan, dan analisis unit inventaris",
    proofType: "Tangkapan Layar Sistem (Screenshot)",
    isFeatured: true,
  },
  {
    id: "helmet-detection-ai",
    title: "Helmet Detection AI Concept",
    category: "Artificial Intelligence / Research / Experiment",
    projectType: "Conceptual Research & Experiment",
    description:
      "Merancang konsep Artificial Intelligence untuk sistem kendaraan cerdas dan kamera pengawas lalu lintas yang dapat mengidentifikasi kepatuhan pengendara motor terhadap penggunaan helm.",
    technologies: ["AI Concept", "Computer Vision Research", "Traffic Safety Systems"],
    icon: BrainCircuit,
    accentColor: "#00A6B8",
    image: "/projects/helmet-detection.jpg",
    imageAlt: "Dokumentasi Lapangan Situasi Lalu Lintas untuk Konsep Deteksi Helm",
    imageCaption: "Studi Observasi Lapangan — Pengendara sepeda motor di jalan raya sebagai subjek analisis klasifikasi visual AI",
    proofType: "Dokumentasi Observasi Lapangan",
  },
  {
    id: "public-transportation-research",
    title: "Public Transportation Research",
    category: "Research / Problem Solving",
    projectType: "Community Problem Exploration",
    description:
      "Penelitian terkait permasalahan transportasi umum (Angkutan Kota) sebagai bagian dari eksplorasi dinamika mobilitas dan pemecahan masalah transportasi di lingkungan masyarakat.",
    technologies: ["Field Research", "Data Gathering", "Problem Solving", "Urban Mobility"],
    icon: Bus,
    accentColor: "#83D8E8",
    image: "/projects/public-transportation.jpg",
    imageAlt: "Dokumentasi Armada Angkutan Kota untuk Penelitian Transportasi",
    imageCaption: "Subjek Riset Lapangan — Moda Angkutan Kota (Angkot) dalam studi pola rute dan efektivitas layanan publik",
    proofType: "Dokumentasi Objek Riset",
  },
  {
    id: "pesantren-river-waste-research",
    title: "Pesantren & River Waste Research",
    category: "Environmental & Social Research / Problem Solving",
    projectType: "Field & Community Study",
    description:
      "Penelitian dan observasi lapangan mengenai tata kelola sampah di lingkungan pesantren dan masyarakat sekitar, dengan fokus mengkaji kebiasaan pembuangan limbah ke aliran sungai serta eksplorasi solusi penanganan sampah yang berkelanjutan.",
    technologies: [],
    icon: Trash2,
    accentColor: "#42C8E5",
    image: "/projects/pesantren-waste.jpg",
    imageAlt: "Dokumentasi Penelitian Sampah Lingkungan Pesantren dan Aliran Sungai",
    imageCaption: "Aktivitas Pengangkutan & Pengelolaan Sampah Pesantren — Studi lapangan penanganan timbunan limbah santri",
    proofType: "Dokumentasi Riset Lapangan",
  },
];

export default function ProjectsSection() {
  const [activeModalImage, setActiveModalImage] = useState<{
    url: string;
    title: string;
    caption: string;
    badge: string;
  } | null>(null);

  const featuredProject = PROJECTS[0];
  const sideProjects = PROJECTS.slice(1, 3);
  const horizontalProject = PROJECTS[3];

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-[#002B3A]/40">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
              04 / SELECTED WORKS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
              Things I&apos;ve Explored &amp; Built
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#42C8E5] font-mono bg-[#031E2C]/80 px-4 py-2 rounded-xl border border-white/10">
            <Camera className="w-4 h-4 text-[#00A6B8]" />
            <span>Setiap karya dilengkapi bukti visual dokumentasi riil</span>
          </div>
        </div>

        {/* Asymmetric Project Grid */}
        <div className="space-y-6 lg:space-y-8">
          
          {/* Top Row: Large Featured Project (7 cols) + Two Stacked Projects (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            
            {/* 1. Large Featured Project Card (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#031E2C]/90 border border-white/10 hover:border-[#42C8E5]/50 transition-all duration-300 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#42C8E5]/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                {/* Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold text-[#031E2C] bg-[#42C8E5]">
                      FEATURED WORK
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#00A6B8] bg-[#00A6B8]/10 px-2.5 py-1 rounded border border-[#00A6B8]/20">
                      <CheckCircle2 className="w-3 h-3 text-[#42C8E5]" />
                      {featuredProject.proofType}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#83D8E8]">
                    {featuredProject.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight group-hover:text-[#42C8E5] transition-colors mb-3">
                  {featuredProject.title}
                </h3>
                <p className="text-sm sm:text-base text-[#B4C4CE] leading-relaxed mb-6">
                  {featuredProject.description}
                </p>

                {/* Proof Visual Frame: Authentic Web App Screenshot */}
                <div className="w-full rounded-xl bg-[#082A38] border border-white/15 overflow-hidden mb-6 group/img relative shadow-xl shadow-black/40">
                  {/* Mockup Top Window Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#031E2C] border-b border-white/10 text-xs font-mono text-[#7D929F]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block" />
                      <span className="text-[#83D8E8] ml-2 text-[11px]">invenbs.app — Live Dashboard</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModalImage({
                          url: featuredProject.image,
                          title: featuredProject.title,
                          caption: featuredProject.imageCaption,
                          badge: featuredProject.proofType,
                        })
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-[#42C8E5] hover:text-white transition-colors cursor-pointer"
                      aria-label="Lihat Bukti Foto Penuh"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Perbesar Bukti</span>
                    </button>
                  </div>

                  {/* Image Display */}
                  <div 
                    onClick={() =>
                      setActiveModalImage({
                        url: featuredProject.image,
                        title: featuredProject.title,
                        caption: featuredProject.imageCaption,
                        badge: featuredProject.proofType,
                      })
                    }
                    className="relative w-full h-56 sm:h-72 cursor-pointer overflow-hidden"
                  >
                    <Image
                      src={featuredProject.image}
                      alt={featuredProject.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031E2C] via-transparent to-transparent opacity-40 group-hover/img:opacity-20 transition-opacity" />
                    
                    {/* Hover indicator pill */}
                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#031E2C]/85 backdrop-blur-md text-xs font-mono text-[#F5F7FA] border border-white/20 shadow-md">
                      <Eye className="w-3.5 h-3.5 text-[#42C8E5]" />
                      <span>Klik untuk memperbesar</span>
                    </div>
                  </div>

                  {/* Image Caption */}
                  <div className="p-3 bg-[#031E2C]/90 border-t border-white/5 text-[11px] text-[#B4C4CE] font-mono flex items-center justify-between">
                    <span className="truncate">{featuredProject.imageCaption}</span>
                    <span className="text-[#42C8E5] shrink-0 ml-2">✓ Verified Asset</span>
                  </div>
                </div>
              </div>

              {/* Technologies Bottom Tags */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-[#082A38] text-[11px] font-mono text-[#F5F7FA] border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-mono text-[#00A6B8]">
                  {featuredProject.projectType}
                </span>
              </div>
            </div>

            {/* Right Column: Two Stacked Projects (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {sideProjects.map((proj) => {
                const Icon = proj.icon;
                return (
                  <div
                    key={proj.id}
                    className="p-6 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 flex flex-col justify-between group flex-1"
                  >
                    <div>
                      {/* Badge & Icon */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#00A6B8] bg-[#00A6B8]/10 px-2.5 py-1 rounded border border-[#00A6B8]/20 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#42C8E5]" />
                          {proj.proofType}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#082A38] flex items-center justify-center text-[#42C8E5]">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Title & Desc */}
                      <h4 className="text-lg font-bold text-[#F5F7FA] tracking-tight group-hover:text-[#42C8E5] transition-colors mb-2">
                        {proj.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#B4C4CE] leading-relaxed mb-4">
                        {proj.description}
                      </p>

                      {/* Compact Image Frame */}
                      <div 
                        onClick={() =>
                          setActiveModalImage({
                            url: proj.image,
                            title: proj.title,
                            caption: proj.imageCaption,
                            badge: proj.proofType,
                          })
                        }
                        className="relative w-full h-36 rounded-xl overflow-hidden border border-white/10 mb-4 cursor-pointer group/side"
                      >
                        <Image
                          src={proj.image}
                          alt={proj.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover group-hover/side:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-[#002B3A]/30 group-hover/side:bg-transparent transition-colors" />
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded bg-[#031E2C]/80 backdrop-blur-md text-[10px] font-mono text-[#F5F7FA]">
                          <span className="truncate">{proj.imageCaption}</span>
                          <Eye className="w-3 h-3 text-[#42C8E5] shrink-0 ml-1.5" />
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                      {proj.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-[#082A38] text-[10px] font-mono text-[#B4C4CE]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Bottom Row: Horizontal Showcase for Project 4 (Waste Research) */}
          <div className="rounded-2xl bg-[#031E2C]/80 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 p-6 sm:p-8 flex flex-col md:flex-row items-stretch justify-between gap-6">
            
            {/* Left side text info */}
            <div className="space-y-3 max-w-xl flex flex-col justify-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#42C8E5] mb-2">
                  <span className="flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4 text-[#42C8E5]" />
                    {horizontalProject.category}
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                  {horizontalProject.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#B4C4CE] leading-relaxed mt-2.5">
                  {horizontalProject.description}
                </p>
              </div>
            </div>

            {/* Right side image preview */}
            <div 
              onClick={() =>
                setActiveModalImage({
                  url: horizontalProject.image,
                  title: horizontalProject.title,
                  caption: horizontalProject.imageCaption,
                  badge: horizontalProject.proofType,
                })
              }
              className="relative w-full md:w-80 h-44 rounded-xl overflow-hidden border border-white/10 cursor-pointer group/bottom shrink-0 shadow-lg"
            >
              <Image
                src={horizontalProject.image}
                alt={horizontalProject.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover group-hover/bottom:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#002B3A]/30 group-hover/bottom:bg-transparent transition-colors" />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded bg-[#031E2C]/85 backdrop-blur-md text-[10px] font-mono text-[#F5F7FA]">
                <span className="truncate">{horizontalProject.imageCaption}</span>
                <Eye className="w-3 h-3 text-[#42C8E5] shrink-0 ml-1.5" />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* High-Resolution Proof Lightbox Modal */}
      {activeModalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#031E2C] border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#082A38]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#42C8E5] bg-[#42C8E5]/10 px-2.5 py-1 rounded border border-[#42C8E5]/20">
                  {activeModalImage.badge}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#F5F7FA]">
                  {activeModalImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="p-1.5 rounded-lg text-[#B4C4CE] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Tutup Pratinjau Foto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Full Image */}
            <div className="relative w-full h-[55vh] sm:h-[65vh] bg-black/50">
              <Image
                src={activeModalImage.url}
                alt={activeModalImage.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1024px"
                className="object-contain"
                priority
              />
            </div>

            {/* Modal Footer Caption */}
            <div className="p-4 px-6 border-t border-white/10 bg-[#031E2C] text-xs font-mono text-[#B4C4CE] flex items-center justify-between">
              <span>{activeModalImage.caption}</span>
              <span className="text-[#00A6B8] hidden sm:inline">Bukti Terverifikasi</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
