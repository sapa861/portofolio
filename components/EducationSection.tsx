import Image from "next/image";
import { GraduationCap, Award, Calendar, CheckCircle2, MapPin, ExternalLink } from "lucide-react";

interface Certificate {
  title: string;
  field: string;
}

const CERTIFICATES: Certificate[] = [
  {
    title: "Sertifikat Kelas Belajar Bootstrap CSS Framework",
    field: "Front-End UI Framework",
  },
  {
    title: "Sertifikat Kelas Belajar Menggunakan Terminal atau CMD untuk Development",
    field: "CLI & Developer Workflow",
  },
  {
    title: "Sertifikat Kelas Belajar JavaScript",
    field: "Core Web Programming",
  },
  {
    title: "Sertifikat Kelas Belajar Pemrograman PHP",
    field: "Backend Web Development",
  },
  {
    title: "Sertifikat Kelas Mengenal Pemrograman Komputer",
    field: "Computer Science Fundamentals",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 lg:py-28">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
            05 / EDUCATION &amp; LEARNING
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
            Education &amp; Professional Growth
          </h2>
          <p className="text-sm sm:text-base text-[#B4C4CE] mt-3 max-w-xl">
            Landasan akademis ilmu komputer dan komitmen belajar berkelanjutan melalui sertifikasi keterampilan teknis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Formal Education Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 overflow-hidden backdrop-blur-sm relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#00A6B8]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative h-44 sm:h-52 overflow-hidden border-b border-white/10">
              <Image
                src="/sttcipasung.jfif"
                alt="Sekolah Tinggi Teknologi Cipasung"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031E2C] via-[#031E2C]/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#42C8E5] bg-[#031E2C]/80 px-3 py-1 rounded-full border border-[#42C8E5]/30 backdrop-blur-sm">
                  FORMAL EDUCATION
                </span>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between relative">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#082A38] border border-white/5 flex items-center justify-center text-[#42C8E5]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <a
                    href="https://maps.app.goo.gl/7NZWtA9axV9ibEyp8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#83D8E8] hover:text-[#42C8E5] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Lihat Lokasi
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-2 mb-6">
                  <h3 className="text-2xl font-bold text-[#F5F7FA] tracking-tight">
                    Sekolah Tinggi Teknologi Cipasung
                  </h3>
                  <div className="text-lg font-semibold text-[#42C8E5]">
                    Sarjana Komputer (S.Kom)
                  </div>
                  <p className="text-xs sm:text-sm text-[#B4C4CE]">
                    Program Studi Teknik Informatika — Mempelajari struktur data, algoritma, rekayasa perangkat lunak, dan arsitektur sistem.
                  </p>
                </div>

                <div className="mb-6 rounded-xl overflow-hidden border border-white/10">
                  <iframe
                    src="https://www.google.com/maps?q=Sekolah+Tinggi+Teknologi+Cipasung&output=embed"
                    title="Lokasi Sekolah Tinggi Teknologi Cipasung"
                    className="w-full h-40 sm:h-44 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#83D8E8]">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#42C8E5]" />
                  2019 – 2023
                </span>
                <span className="text-[#00A6B8] font-semibold">Graduated</span>
              </div>
            </div>
          </div>

          {/* Certifications & Continuous Learning (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 p-8 backdrop-blur-sm">
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#83D8E8]">
                  VERIFIED CERTIFICATIONS
                </span>
                <h3 className="text-xl font-bold text-[#F5F7FA] tracking-tight mt-1">
                  Continuous Technical Upskilling
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#082A38] border border-white/5 flex items-center justify-center text-[#00A6B8]">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#B4C4CE] mb-6 leading-relaxed">
              Program pelatihan tersertifikasi untuk memperdalam pemrograman dasar, framework antarmuka, alur kerja terminal pengembang, dan bahasa web server.
            </p>

            {/* Certifications List */}
            <div className="space-y-3">
              {CERTIFICATES.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#082A38]/70 border border-white/5 hover:border-[#42C8E5]/30 transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#42C8E5] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#F5F7FA] group-hover:text-[#42C8E5] transition-colors leading-snug">
                        {cert.title}
                      </h4>
                      <span className="text-[11px] font-mono text-[#7D929F] mt-0.5 block">
                        {cert.field}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#00A6B8] bg-[#00A6B8]/10 px-2 py-0.5 rounded border border-[#00A6B8]/20 shrink-0">
                    Verified
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
