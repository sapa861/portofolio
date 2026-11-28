import { 
  Layout, 
  Database, 
  Wrench, 
  Palette
} from "lucide-react";

interface SkillCategory {
  title: string;
  description: string;
  icon: React.ElementType;
  skills: { name: string; tag?: string }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Front-End Development",
    description: "Membangun tampilan web yang responsif, modern, semantik, dan interaktif.",
    icon: Layout,
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Bootstrap" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    title: "Back-End & Database",
    description: "Pengelolaan alur data, framework server-side, dan arsitektur database.",
    icon: Database,
    skills: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "MySQL" },
      { name: "Basic Database Management" },
    ],
  },
  {
    title: "Tools & Environment",
    description: "Perangkat kerja esensial untuk produktivitas pengembangan, AI workflow, dan kolaborasi.",
    icon: Wrench,
    skills: [
      { name: "Visual Studio Code" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Antigravity" },
      { name: "Terminal / CMD" },
    ],
  },
  {
    title: "Design & Development",
    description: "Prinsip antarmuka, pembuatan purwarupa desain, dan pemecahan masalah fungsional.",
    icon: Palette,
    skills: [
      { name: "Figma" },
      { name: "Google Stitch" },
      { name: "UI/UX Fundamentals" },
      { name: "Web Interface Design" },
      { name: "Problem Solving" },
      { name: "Web Development" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="w-[92%] max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest text-[#42C8E5] bg-[#42C8E5]/10 border border-[#42C8E5]/20 mb-3">
            03 / SKILLS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA]">
            Tools &amp; Technologies
          </h2>
          <p className="text-sm sm:text-base text-[#B4C4CE] mt-3 max-w-xl">
            Perangkat teknis dan metodologi yang saya gunakan dalam pengajaran, eksplorasi antarmuka, dan perancangan web.
          </p>
        </div>

        {/* 4 Clean Minimalist Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 backdrop-blur-sm group flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#082A38] border border-white/10 flex items-center justify-center text-[#42C8E5] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-[#42C8E5]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#F5F7FA] tracking-tight">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#7D929F] mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Badges / Tool Labels */}
                  <div className="flex flex-wrap gap-2.5 pt-4">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-medium text-[#F5F7FA] bg-[#082A38] hover:bg-[#00A6B8]/20 hover:text-[#42C8E5] border border-white/5 hover:border-[#42C8E5]/40 transition-all duration-200 select-none cursor-default"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00A6B8] mr-2"></span>
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Subtle Accent Bar */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#7D929F]">
                  <span>CATEGORY // {String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-[#00A6B8] group-hover:text-[#42C8E5] transition-colors">
                    {cat.skills.length} Capabilities
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
