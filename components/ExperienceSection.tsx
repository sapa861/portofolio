"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  Video, 
  Image as ImageIcon, 
  Maximize2, 
  X,
  Play
} from "lucide-react";

interface MediaPhoto {
  src: string;
  alt: string;
  title: string;
  width?: number;
  height?: number;
}

interface MediaVideo {
  src: string;
  title: string;
  caption?: string;
  poster?: string;
}

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  responsibilities?: string[];
  isCurrent?: boolean;
  mapUrl?: string;
  mediaHeading?: string;
  photo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    priority?: boolean;
  };
  galleryVideos?: MediaVideo[];
  galleryPhotos?: MediaPhoto[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "linxbrain-indonesia",
    role: "Copasilitator",
    organization: "Linxbrain Indonesia",
    period: "July 2022",
    location: "Bogor, Indonesia",
    isCurrent: false,
    mapUrl: "https://maps.app.goo.gl/hupKm37FAHALS22j8",
    mediaHeading: "Dokumentasi Lokasi & Gedung:",
    photo: {
      src: "/linxbrain-indonesia.png",
      alt: "Foto gedung Linxbrain Indonesia di Bogor",
      width: 1086,
      height: 435,
    },
    description:
      "Pernah berperan sebagai copasilitator Linxbrain Indonesia dalam kegiatan di Bogor.",
  },
  {
    id: "smk-galunggung",
    role: "Asisten Lab Komputer",
    organization: "SMK Galunggung",
    period: "August 2022 – July 2023",
    location: "Tasikmalaya, Indonesia",
    isCurrent: false,
    mapUrl: "https://maps.app.goo.gl/PkAXyMfXo71PMWou6",
    mediaHeading: "Dokumentasi Lokasi & Gedung:",
    photo: {
      src: "/smk-galunggung-gedung.png",
      alt: "Foto gedung SMK Galunggung",
      width: 1181,
      height: 445,
    },
    description: "Pengalaman sebagai asisten laboratorium komputer.",
  },
  {
    id: "smk-riyadlut-tauhid",
    role: "Guru Produktif Rekayasa Perangkat Lunak (RPL)",
    organization: "SMK Riyadlut Tauhid",
    period: "July 2023 – June 2026",
    location: "Tasikmalaya, Indonesia",
    isCurrent: false,
    mapUrl: "https://maps.app.goo.gl/3YB6hDKRcSKBJGNh6",
    mediaHeading: "Dokumentasi Lokasi & Gedung:",
    photo: {
      src: "/smk-riyadlut-tauhid.png",
      alt: "Foto gedung SMK Riyadlut Tauhid di Tasikmalaya",
      width: 994,
      height: 437,
    },
    description:
      "Mengajar dan membimbing siswa dalam bidang Rekayasa Perangkat Lunak, khususnya pada materi pemrograman dasar, pengembangan web, basis data, dan teknologi informasi.",
    responsibilities: [
      "Menyusun modul, materi, dan perangkat pembelajaran.",
      "Mengajar pemrograman dasar.",
      "Mengajar HTML, CSS, dan JavaScript.",
      "Mengenalkan konsep basis data.",
      "Membimbing praktik pembuatan aplikasi dan website.",
      "Melakukan penilaian hasil belajar.",
      "Membantu siswa mengembangkan kemampuan berpikir logis dan problem solving.",
      "Mengintegrasikan teknologi digital dalam proses pembelajaran.",
    ],
  },
  {
    id: "smk-it-al-hidayah",
    role: "Guru Produktif Rekayasa Perangkat Lunak (RPL)",
    organization: "SMK IT Al-Hidayah",
    period: "July 2026 – Present",
    location: "Bandung Barat, Indonesia",
    isCurrent: true,
    mapUrl: "https://maps.app.goo.gl/fKxtHZSNrpXiV45f8",
    mediaHeading: "Dokumentasi Lokasi, Gedung & Aktivitas:",
    photo: {
      src: "/smkalhidayah2.PNG",
      alt: "Foto gedung dan lingkungan SMK IT Al-Hidayah di Bandung Barat",
      width: 800,
      height: 500,
      priority: true,
    },
    galleryVideos: [
      {
        src: "/foto-smk/video-smk-al-hidayah.mp4",
        title: "Keseruan & Dokumentasi di Kelas",
        caption: "Momen seru dan interaktif saat presentasi dan pembelajaran kejuruan di SMK IT Al-Hidayah.",
        poster: "/foto-smk/video-thumbnail.jpg",
      },
    ],
    galleryPhotos: [
      {
        src: "/foto-smk/foto-bersama.jpeg",
        alt: "Foto bersama dewan guru dan tenaga pendidik SMK IT Al-Hidayah",
        title: "Foto Bersama Dewan Guru & Staf",
      },
      {
        src: "/foto-smk/kegiatan-kelas-1.jpeg",
        alt: "Aktivitas praktikum dan pembelajaran siswa di kelas",
        title: "Aktivitas Praktik & Belajar Siswa",
      },
      {
        src: "/foto-smk/pembelajaran-interaktif.jpeg",
        alt: "Presentasi siswa di depan kelas dalam kegiatan pembelajaran interaktif materi kejuruan",
        title: "Pembelajaran Interaktif di Kelas",
      },
      {
        src: "/foto-smk/kegiatan-guru.jpeg",
        alt: "Dokumentasi kegiatan guru dan pendidik di sekolah",
        title: "Dokumentasi Guru & Pembimbing",
      },
    ],
    description:
      "Mengajar dan membimbing siswa dalam bidang Rekayasa Perangkat Lunak, khususnya pada materi pemrograman dasar, pengembangan web, basis data, dan teknologi informasi.",
    responsibilities: [
      "Menyusun modul, materi, dan perangkat pembelajaran.",
      "Mengajar pemrograman dasar.",
      "Mengajar HTML, CSS, dan JavaScript.",
      "Mengenalkan konsep basis data.",
      "Membimbing praktik pembuatan aplikasi dan website.",
      "Melakukan penilaian hasil belajar.",
      "Membantu siswa mengembangkan kemampuan berpikir logis dan problem solving.",
      "Mengintegrasikan teknologi digital dalam proses pembelajaran.",
    ],
  },
];

export default function ExperienceSection() {
  const [activeModalImage, setActiveModalImage] = useState<{ src: string; title: string; alt: string } | null>(null);

  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-[#002B3A]/60">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
            02 / EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
            My Professional Journey
          </h2>
          <p className="text-sm sm:text-base text-[#B4C4CE] mt-3 max-w-xl">
            Dedikasi dalam dunia pendidikan teknologi, pendampingan praktikum pemrograman, dan fasilitasi pembelajaran (2022 – 2026).
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCES.map((exp) => {
            const hasExtraMedia = (exp.galleryVideos && exp.galleryVideos.length > 0) || (exp.galleryPhotos && exp.galleryPhotos.length > 0);

            return (
              <div key={exp.id} className="relative group">
                
                {/* Timeline Indicator Dot */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex items-center justify-center">
                  <span className="relative flex h-4 w-4">
                    {exp.isCurrent && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42C8E5] opacity-60"></span>
                    )}
                    <span className={`relative inline-flex rounded-full h-4 w-4 ${exp.isCurrent ? "bg-[#42C8E5]" : "bg-[#031E2C]"} border-2 border-[#42C8E5]`}></span>
                  </span>
                </div>

                {/* Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#031E2C]/80 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 backdrop-blur-sm">
                  
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm sm:text-base font-bold tracking-wide text-[#42C8E5]">
                        {exp.organization}
                      </span>
                      {exp.location && (
                        exp.mapUrl ? (
                          <a
                            href={exp.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Lihat lokasi di Google Maps"
                            className="inline-flex items-center gap-1.5 text-xs text-[#7D929F] hover:text-[#42C8E5] transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#42C8E5]" />
                            <span>{exp.location}</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#7D929F]">
                            <MapPin className="w-3.5 h-3.5 text-[#7D929F]" />
                            {exp.location}
                          </span>
                        )
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#83D8E8] bg-[#082A38] px-3 py-1 rounded-md border border-white/5">
                      <Calendar className="w-3.5 h-3.5 text-[#42C8E5]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Role Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA] tracking-tight mb-3">
                    {exp.role}
                  </h3>

                  {/* Main Description */}
                  <p className="text-sm sm:text-base leading-relaxed text-[#B4C4CE] mb-4">
                    {exp.description}
                  </p>

                  {/* Specific Responsibilities (if any) */}
                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-white/10">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#83D8E8] mb-3 flex items-center gap-2 font-semibold">
                        <Briefcase className="w-3.5 h-3.5 text-[#42C8E5]" />
                        Tanggung Jawab &amp; Lingkup Pembelajaran:
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B4C4CE]">
                            <CheckCircle className="w-4 h-4 text-[#00A6B8] shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Media Section: Photos and Videos */}
                  {(exp.photo || hasExtraMedia) && (
                    <div className="mt-6 pt-5 border-t border-white/10">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#83D8E8] flex items-center gap-2 font-semibold mb-4">
                        <MapPin className="w-3.5 h-3.5 text-[#42C8E5]" />
                        {exp.mediaHeading ?? "Dokumentasi Lokasi & Gedung:"}
                      </h4>

                      {/* If experience has extra media (like SMK IT Al-Hidayah with photos & video) */}
                      {hasExtraMedia ? (
                        <div className="space-y-6">
                          
                          {/* Top Row: Balanced Side-by-Side Showcase (Gedung & Video) */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                            
                            {/* Card 1: Building & Campus Photo */}
                            {exp.photo && (
                              <div className="flex flex-col h-full">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-xs font-mono text-[#83D8E8] flex items-center gap-1.5">
                                    <ImageIcon className="w-3.5 h-3.5 text-[#42C8E5]" />
                                    Gedung &amp; Kampus Sekolah
                                  </span>
                                  <span className="text-[11px] font-mono text-[#7D929F]">Klik untuk perbesar</span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setActiveModalImage({
                                    src: exp.photo!.src,
                                    title: `Gedung ${exp.organization}`,
                                    alt: exp.photo!.alt,
                                  })}
                                  className="relative flex-1 w-full aspect-video sm:aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#082A38] group/photo shadow-lg hover:border-[#42C8E5]/50 transition-all text-left focus:outline-none focus:ring-2 focus:ring-[#42C8E5]/50 block"
                                >
                                  <Image
                                    src={exp.photo.src}
                                    alt={exp.photo.alt}
                                    fill
                                    priority={exp.photo.priority}
                                    sizes="(max-width: 768px) 100vw, 600px"
                                    className="object-cover group-hover/photo:scale-105 transition-transform duration-500"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#031E2C] via-transparent to-transparent opacity-85" />
                                  
                                  {/* Hover Zoom Icon */}
                                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity bg-black/30">
                                    <div className="p-2 rounded-full bg-[#031E2C]/90 border border-[#42C8E5]/50 text-[#42C8E5] shadow-lg backdrop-blur-sm">
                                      <Maximize2 className="w-4 h-4" />
                                    </div>
                                  </div>

                                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                                    <span className="text-xs font-mono text-[#F5F7FA] font-medium drop-shadow-md">
                                      Gedung {exp.organization}
                                    </span>
                                    <span className="text-[10px] font-mono text-[#83D8E8] bg-[#002B3A]/90 px-2 py-0.5 rounded border border-white/10">
                                      Bandung Barat
                                    </span>
                                  </div>
                                </button>
                              </div>
                            )}

                            {/* Card 2: School Documentation Video */}
                            {exp.galleryVideos && exp.galleryVideos.length > 0 && (
                              <div className="flex flex-col h-full">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-xs font-mono text-[#83D8E8] flex items-center gap-1.5">
                                    <Video className="w-3.5 h-3.5 text-[#42C8E5]" />
                                    {exp.galleryVideos[0].title}
                                  </span>
                                  <span className="text-[10px] font-mono text-[#42C8E5] bg-[#42C8E5]/10 px-2 py-0.5 rounded border border-[#42C8E5]/20 flex items-center gap-1">
                                    <Play className="w-2.5 h-2.5 fill-[#42C8E5]" /> Momen Seru di Kelas
                                  </span>
                                </div>

                                <div className="relative flex-1 w-full aspect-video sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#42C8E5]/30 bg-black shadow-lg">
                                  <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    poster={exp.galleryVideos[0].poster}
                                    className="w-full h-full object-cover bg-black"
                                  >
                                    <source src={exp.galleryVideos[0].src} type="video/mp4" />
                                    Browser Anda tidak mendukung pemutaran video HTML5.
                                  </video>
                                </div>
                              </div>
                            )}

                          </div>

                          {/* Bottom Row: 4 Photo Frames Full Width */}
                          {exp.galleryPhotos && exp.galleryPhotos.length > 0 && (
                            <div className="pt-2">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-mono text-[#83D8E8] flex items-center gap-1.5">
                                  <ImageIcon className="w-3.5 h-3.5 text-[#42C8E5]" />
                                  Dokumentasi Praktikum &amp; Pembelajaran
                                </span>
                                <span className="text-[11px] font-mono text-[#7D929F]">
                                  {exp.galleryPhotos.length} Foto Dokumentasi
                                </span>
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                                {exp.galleryPhotos.map((photo, pIdx) => (
                                  <button
                                    key={pIdx}
                                    type="button"
                                    onClick={() => setActiveModalImage({
                                      src: photo.src,
                                      title: photo.title,
                                      alt: photo.alt,
                                    })}
                                    className="group/thumb relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 hover:border-[#42C8E5]/60 transition-all duration-300 bg-[#082A38] focus:outline-none focus:ring-2 focus:ring-[#42C8E5]/50 shadow-md text-left block"
                                  >
                                    <Image
                                      src={photo.src}
                                      alt={photo.alt}
                                      fill
                                      sizes="(max-width: 768px) 50vw, 280px"
                                      className="object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-75 group-hover/thumb:opacity-90 transition-opacity" />
                                    
                                    {/* Hover Zoom Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity bg-black/25">
                                      <div className="p-1.5 rounded-full bg-[#031E2C]/90 text-[#42C8E5] border border-[#42C8E5]/40 shadow-sm">
                                        <Maximize2 className="w-3.5 h-3.5" />
                                      </div>
                                    </div>

                                    <div className="absolute bottom-2 left-2 right-2">
                                      <p className="text-[11px] font-medium text-white truncate drop-shadow-sm">
                                        {photo.title}
                                      </p>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                        </div>
                      ) : (
                        /* Standard Single Photo Display (for experiences with only 1 building photo) */
                        exp.photo && (
                          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#082A38] max-w-lg w-full group/photo shadow-xl relative">
                            <Image
                              src={exp.photo.src}
                              alt={exp.photo.alt}
                              width={exp.photo.width}
                              height={exp.photo.height}
                              priority={exp.photo.priority}
                              sizes="(max-width: 768px) 100vw, 512px"
                              className="block w-full h-52 sm:h-60 object-cover group-hover/photo:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#031E2C] via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                              <span className="text-xs font-mono text-[#F5F7FA] font-medium">
                                Gedung {exp.organization}
                              </span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal for Photo Enlarge */}
      {activeModalImage && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label={activeModalImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#031E2C] border border-[#42C8E5]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#002B3A]/80">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#42C8E5]" />
                <h3 className="text-sm sm:text-base font-semibold text-[#F5F7FA] truncate">
                  {activeModalImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="p-1.5 rounded-lg text-[#B4C4CE] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Tutup preview gambar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Area */}
            <div className="relative w-full h-[55vh] sm:h-[65vh] bg-[#082A38] flex items-center justify-center p-2">
              <Image
                src={activeModalImage.src}
                alt={activeModalImage.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 95vw, 1000px"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-white/10 bg-[#002B3A]/60 flex items-center justify-between">
              <p className="text-xs text-[#B4C4CE]">{activeModalImage.alt}</p>
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="text-xs font-mono text-[#42C8E5] hover:underline"
              >
                Tutup (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
