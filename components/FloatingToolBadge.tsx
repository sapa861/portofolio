interface FloatingToolBadgeProps {
  label: string;
  icon?: React.ReactNode;
  className?: string;
  animationClass?: string;
  rotation?: string;
}

export default function FloatingToolBadge({
  label,
  icon,
  className = "",
  animationClass = "animate-float-1",
  rotation = "-rotate-2",
}: FloatingToolBadgeProps) {
  return (
    <div
      className={`absolute z-20 pointer-events-auto select-none transition-transform duration-300 hover:scale-110 hover:z-30 ${animationClass} ${className}`}
      style={{ willChange: "transform" }}
    >
      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#00A6B8] hover:bg-[#42C8E5] text-[#031E2C] font-semibold text-xs tracking-wider uppercase shadow-lg shadow-black/30 border border-[#83D8E8]/50 backdrop-blur-sm transition-colors duration-200 ${rotation}`}
      >
        {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
        <span>{label}</span>
        <span
          className="text-[#031E2C]/70 text-[11px] font-bold ml-0.5 hover:text-[#031E2C]"
          aria-hidden="true"
        >
          ×
        </span>
      </div>
    </div>
  );
}
