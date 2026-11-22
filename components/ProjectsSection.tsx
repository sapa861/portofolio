import { Database, BrainCircuit, Bus, Trash2, ArrowUpRight, Layers, FileCode } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  projectType: string;
  description: string;
  technologies: string[];
  icon: React.ElementType;
  accentColor: string;
  isFeatured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "inventory-management",
    title: "Inventory Management Application",
    category: "Web Application / Database",
    projectType: "Web Application System",
    description:
      "Aplikasi inventaris barang yang berfokus pada efisiensi pengelolaan data dan kemudahan manajemen inventaris.",
    technologies: ["PHP", "MySQL", "Web Development", "Database Architecture"],
    icon: Database,
    accentColor: "#42C8E5",
    isFeatured: true,
  },
  {
    id: "helmet-detection-ai",
    title: "Helmet Detection AI Concept",
    category: "Artificial Intelligence / Research / Experiment",
    projectType: "Conceptual Research & Experiment",
    description:
      "Merancang konsep Artificial Intelligence untuk sistem kendaraan yang dapat mengidentifikasi pengendara yang tidak menggunakan helm.",
    technologies: ["AI Concept", "Computer Vision Research", "Safety Systems"],
    icon: BrainCircuit,
    accentColor: "#00A6B8",
  },
  {
    id: "public-transportation-research",
    title: "Public Transportation Research",
    category: "Research / Problem Solving",
    projectType: "Community Problem Exploration",
    description:
      "Penelitian terkait permasalahan transportasi umum sebagai bagian dari eksplorasi dan pemecahan masalah di lingkungan masyarakat.",
    technologies: ["Field Research", "Data Gathering", "Problem Solving"],
    icon: Bus,
    accentColor: "#83D8E8",
  },
  {
    id: "community-waste-research",
    title: "Community Waste Research",
    category: "Social Research / Problem Solving",
    projectType: "Environmental Research",
    description:
      "Penelitian mengenai permasalahan sampah di lingkungan masyarakat dan eksplorasi ide untuk memahami permasalahan tersebut.",
    technologies: ["Social Research", "Environmental Study", "Ideation"],
    icon: Trash2,
    accentColor: "#42C8E5",
  },
];

export default function ProjectsSection() {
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
          <p className="text-xs sm:text-sm text-[#7D929F] font-mono max-w-md">
            // Representasi proyek riil, riset mandiri, dan eksplorasi konsep berbasis teknologi &amp; pemecahan masalah.
          </p>
        </div>

        {/* Asymmetric Project Grid */}
        <div className="space-y-6 lg:space-y-8">
          
          {/* Top Row: Large Featured Project (7 cols) + Two Stacked Projects (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            
            {/* 1. Large Featured Project Card (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#031E2C]/90 border border-white/10 hover:border-[#42C8E5]/50 transition-all duration-300 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#42C8E5]/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                {/* Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold text-[#031E2C] bg-[#42C8E5]">
                    FEATURED WORK
                  </span>
                  <span className="text-xs font-mono text-[#83D8E8]">
                    {featuredProject.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F7FA] tracking-tight group-hover:text-[#42C8E5] transition-colors mb-4">
                  {featuredProject.title}
                </h3>
                <p className="text-sm sm:text-base text-[#B4C4CE] leading-relaxed mb-6">
                  {featuredProject.description}
                </p>

                {/* Conceptual Architectural Blueprint Visual */}
                <div className="w-full rounded-xl bg-[#082A38] border border-white/10 p-5 mb-6 font-mono text-xs text-[#B4C4CE] relative overflow-hidden">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px] text-[#7D929F]">
                    <span className="flex items-center gap-1.5">
                      <FileCode className="w-3.5 h-3.5 text-[#42C8E5]" />
                      Schema Blueprint // Model: items_inventory
                    </span>
                    <span className="text-[#00A6B8]">Relational DB</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-2.5 rounded bg-[#031E2C] border border-white/5">
                      <div className="text-[#83D8E8] font-semibold">Core Tables</div>
                      <div className="text-[#7D929F] mt-1">items, categories, stock_logs</div>
                    </div>
                    <div className="p-2.5 rounded bg-[#031E2C] border border-white/5">
                      <div className="text-[#83D8E8] font-semibold">CRUD Workflows</div>
                      <div className="text-[#7D929F] mt-1">Inbound, outbound &amp; audit</div>
                    </div>
                    <div className="p-2.5 rounded bg-[#031E2C] border border-white/5">
                      <div className="text-[#83D8E8] font-semibold">Stack Engine</div>
                      <div className="text-[#7D929F] mt-1">PHP / MySQL Backend</div>
                    </div>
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
                    className="p-6 sm:p-7 rounded-2xl bg-[#031E2C]/85 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 flex flex-col justify-between group flex-1"
                  >
                    <div>
                      {/* Badge & Icon */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#00A6B8] bg-[#00A6B8]/10 px-2.5 py-1 rounded border border-[#00A6B8]/20">
                          {proj.projectType}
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
          <div className="rounded-2xl bg-[#031E2C]/80 border border-white/10 hover:border-[#42C8E5]/40 transition-all duration-300 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#42C8E5]">
                <Trash2 className="w-4 h-4 text-[#42C8E5]" />
                <span>{horizontalProject.category}</span>
                <span className="text-[#7D929F]">•</span>
                <span className="text-[#7D929F]">{horizontalProject.projectType}</span>
              </div>
              <h4 className="text-xl font-bold text-[#F5F7FA]">
                {horizontalProject.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#B4C4CE] leading-relaxed">
                {horizontalProject.description}
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {horizontalProject.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-[#082A38] text-[11px] font-mono text-[#83D8E8] border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-mono text-[#7D929F]">
                Social Impact Exploration
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
