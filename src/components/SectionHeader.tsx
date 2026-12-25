interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: "blue" | "violet";
  centered?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  accent = "blue",
  centered = false,
}: SectionHeaderProps) {
  const isBlue = accent === "blue";

  return (
    <div className={centered ? "text-center" : undefined}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#7698FF]/20 bg-[#050C1F]/80 px-3.5 py-1 font-mono text-[11px] font-medium tracking-widest text-[#CBD5E1] uppercase backdrop-blur-md">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isBlue
              ? "bg-[#4C8DFF] shadow-[0_0_8px_#4C8DFF]"
              : "bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]"
          }`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-3.5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
        {title}
      </h2>

      <div
        className={`mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r ${
          centered ? "mx-auto " : ""
        }${
          isBlue
            ? "from-[#4C8DFF] via-[#8B5CF6]/75 to-transparent"
            : "from-[#8B5CF6] via-[#4C8DFF]/75 to-transparent"
        }`}
        aria-hidden="true"
      />

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#9CA8B8]">
          {description}
        </p>
      )}
    </div>
  );
}
