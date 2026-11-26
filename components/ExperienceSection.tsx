import Image from "next/image";
import { Briefcase, Calendar, MapPin, CheckCircle, ExternalLink } from "lucide-react";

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
  mapEmbedUrl?: string;
  mediaHeading?: string;
  photo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    priority?: boolean;
  };
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "smk-it-al-hidayah",
    role: "Guru Produktif Rekayasa Perangkat Lunak (RPL)",
    organization: "SMK IT Al-Hidayah",
    period: "July 2026 – Present",
    location: "Bandung Barat, Indonesia",
    isCurrent: true,
    mapUrl: "https://maps.app.goo.gl/fKxtHZSNrpXiV45f8",
    mapEmbedUrl: "https://maps.google.com/maps?q=-7.0144571,107.2843688&z=17&output=embed",
    mediaHeading: "Lokasi & Gedung Sekolah:",
    photo: {
      src: "/smkalhidayah2.PNG",
      alt: "Foto gedung SMK IT Al-Hidayah di Bandung Barat",
      width: 286,
      height: 201,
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
    id: "smk-riyadlut-tauhid",
    role: "Guru Produktif Rekayasa Perangkat Lunak (RPL)",
    organization: "SMK Riyadlut Tauhid",
    period: "July 2023 – Present",
    location: "Tasikmalaya, Indonesia",
    isCurrent: true,
    mapUrl: "https://maps.app.goo.gl/3YB6hDKRcSKBJGNh6",
    mapEmbedUrl: "https://maps.google.com/maps?q=-7.317325,108.1376674&z=17&output=embed",
    mediaHeading: "Lokasi & Gedung Sekolah:",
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
    id: "linxbrain-indonesia",
    role: "Copasilitator",
    organization: "Linxbrain Indonesia",
    period: "July 2022 – Present",
    location: "Bogor, Indonesia",
    isCurrent: true,
    mapUrl: "https://maps.app.goo.gl/hupKm37FAHALS22j8",
    mapEmbedUrl: "https://maps.google.com/maps?q=-6.4919235,106.8453483&z=17&output=embed",
    mediaHeading: "Lokasi & Gedung:",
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
    period: "August 2022 – Present",
    isCurrent: true,
    mapUrl: "https://maps.app.goo.gl/PkAXyMfXo71PMWou6",
    mapEmbedUrl: "https://maps.google.com/maps?q=-7.3439093,108.2124508&z=17&output=embed",
    mediaHeading: "Lokasi & Gedung Sekolah:",
    photo: {
      src: "/smk-galunggung-gedung.png",
      alt: "Foto gedung SMK Galunggung",
      width: 1181,
      height: 445,
      priority: true,
    },
    description: "Pengalaman sebagai asisten laboratorium komputer.",
  },
];

export default function ExperienceSection() {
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
            Dedikasi dalam dunia pendidikan teknologi, pendampingan praktikum pemrograman, dan fasilitasi pembelajaran.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/10 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex items-center justify-center">
                <span className="relative flex h-4 w-4">
                  {exp.isCurrent && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42C8E5] opacity-60"></span>
                  )}
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#031E2C] border-2 border-[#42C8E5]"></span>
                </span>
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#031E2C]/80 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 backdrop-blur-sm">
                
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-semibold tracking-wide text-[#42C8E5]">
                      {exp.organization}
                    </span>
                    {exp.location && (
                      exp.mapUrl ? (
                        <a
                          href={exp.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#7D929F] hover:text-[#42C8E5] transition-colors"
                        >
                          <MapPin className="w-3 h-3 text-[#42C8E5]" />
                          {exp.location}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-[#7D929F]">
                          <MapPin className="w-3 h-3 text-[#7D929F]" />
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

                {/* Location & Building Photo */}
                {(exp.photo || exp.mapEmbedUrl) && (
                  <div className="mt-5 pt-5 border-t border-white/10">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#83D8E8] mb-3 flex items-center gap-2 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#42C8E5]" />
                      {exp.mediaHeading ?? "Lokasi & Gedung:"}
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.photo && (
                        <div className="rounded-xl overflow-hidden border border-white/10 bg-[#082A38] max-w-sm w-full">
                          <Image
                            src={exp.photo.src}
                            alt={exp.photo.alt}
                            width={exp.photo.width}
                            height={exp.photo.height}
                            priority={exp.photo.priority}
                            sizes="(max-width: 768px) 100vw, 384px"
                            className="block w-full h-48 sm:h-52 object-cover"
                          />
                          <p className="px-3 py-2 text-[11px] font-mono text-[#7D929F] border-t border-white/5">
                            Gedung {exp.organization}
                          </p>
                        </div>
                      )}

                      {exp.mapEmbedUrl && exp.mapUrl && (
                        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#082A38]">
                          <iframe
                            title={`Peta lokasi ${exp.organization}`}
                            src={exp.mapEmbedUrl}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full min-h-[190px] md:min-h-[210px]"
                            style={{ border: 0 }}
                          />
                          <a
                            href={exp.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3 py-2.5 text-[11px] font-mono font-semibold text-[#83D8E8] hover:text-[#42C8E5] bg-[#031E2C] border-t border-white/5 transition-colors"
                          >
                            Buka di Google Maps
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
