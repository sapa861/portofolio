import Image from "next/image";
import { BookOpen, Compass, Code, Quote, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
            01 / ABOUT ME
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
            A Little About My Journey
          </h2>
        </div>

        {/* Editorial Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Story Text (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#031E2C]/80 border border-white/10 backdrop-blur-md relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00A6B8]/10 rounded-full blur-3xl pointer-events-none" />
              
              <p className="text-base sm:text-lg leading-relaxed text-[#F5F7FA] font-normal">
                Saya memiliki latar belakang pendidikan di bidang Informatika dan pengalaman dalam dunia pendidikan, khususnya pada bidang Rekayasa Perangkat Lunak. Ketertarikan saya terhadap teknologi tidak hanya berhenti pada bagaimana sebuah program bekerja, tetapi juga bagaimana teknologi dapat membantu menyelesaikan masalah dan memberikan pengalaman yang lebih baik bagi penggunanya.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#B4C4CE]">
                Saya menikmati proses mengajar, mengeksplorasi teknologi baru, mempelajari pengembangan web, serta merancang ide menjadi sesuatu yang dapat digunakan dan bermanfaat.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#B4C4CE]">
                Bagi saya, proses belajar dan berkembang merupakan bagian penting dari perjalanan profesional.
              </p>

              {/* Personal Quick Specs */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#7D929F]">Base Location</span>
                  <span className="text-sm font-semibold text-[#F5F7FA]">Tasikmalaya, ID</span>
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#7D929F]">Degree</span>
                  <span className="text-sm font-semibold text-[#42C8E5]">S.Kom (Informatika)</span>
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#7D929F]">Teaching Domain</span>
                  <span className="text-sm font-semibold text-[#F5F7FA]">RPL &amp; Web Dev</span>
                </div>
              </div>
            </div>

            {/* Three Foundational Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-[#082A38]/70 border border-white/5 hover:border-[#42C8E5]/30 transition-colors">
                <BookOpen className="w-5 h-5 text-[#42C8E5] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F5F7FA]">Educator</h3>
                <p className="text-xs text-[#B4C4CE] mt-1 leading-relaxed">
                  Membimbing siswa membangun logika pemrograman &amp; fondasi software engineering.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#082A38]/70 border border-white/5 hover:border-[#42C8E5]/30 transition-colors">
                <Code className="w-5 h-5 text-[#00A6B8] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F5F7FA]">Developer</h3>
                <p className="text-xs text-[#B4C4CE] mt-1 leading-relaxed">
                  Mengeksplorasi antarmuka web responsif, arsitektur basis data, dan performa.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#082A38]/70 border border-white/5 hover:border-[#42C8E5]/30 transition-colors">
                <Compass className="w-5 h-5 text-[#83D8E8] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F5F7FA]">Learner</h3>
                <p className="text-xs text-[#B4C4CE] mt-1 leading-relaxed">
                  Menjaga rasa ingin tahu tinggi terhadap tren teknologi dan kecerdasan buatan.
                </p>
              </div>
            </div>
          </div>

          {/* Highlight Quote & Personality Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Featured Motto Banner */}
            <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#082A38] to-[#031E2C] border border-[#42C8E5]/25 shadow-xl shadow-black/40 relative overflow-hidden">
              <Quote className="w-12 h-12 text-[#42C8E5]/20 absolute -top-1 -right-1 pointer-events-none" />
              
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#42C8E5] block mb-3">
                Personal Motto
              </span>
              
              <blockquote className="text-xl sm:text-2xl font-bold text-[#F5F7FA] leading-snug tracking-tight">
                &ldquo;Semua Hal Besar Berawal Dari Yang Terkecil.&rdquo;
              </blockquote>

              <p className="text-xs sm:text-sm text-[#B4C4CE] mt-4 leading-relaxed">
                Prinsip ini memandu saya dalam mengajar maupun menulis baris kode pertama: sebuah sistem besar dibangun dari instruksi sederhana yang disusun dengan ketelitian dan komitmen.
              </p>

              <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden relative border border-[#42C8E5]/50 shrink-0 shadow-md">
                  <Image
                    src="/saparudin-buhori.jpg"
                    alt="Saparudin Buhori"
                    fill
                    sizes="40px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F5F7FA]">Saparudin Buhori</div>
                  <div className="text-[11px] text-[#7D929F]">Informatics &amp; RPL Educator</div>
                </div>
              </div>
            </div>

            {/* Approach summary checklist */}
            <div className="p-6 rounded-2xl bg-[#031E2C]/50 border border-white/5 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#83D8E8] font-semibold">
                Core Mindset
              </h3>
              <ul className="space-y-2.5 text-xs text-[#B4C4CE]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#42C8E5] shrink-0 mt-0.5" />
                  <span>Pendekatan edukatif yang memprioritaskan pemahaman konsep dan problem solving.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#42C8E5] shrink-0 mt-0.5" />
                  <span>Fokus pada kode yang rapi, struktur semantik, dan pengalaman antarmuka intuitif.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#42C8E5] shrink-0 mt-0.5" />
                  <span>Kombinasi teori akademis dengan latihan praktik langsung dalam membangun website.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
