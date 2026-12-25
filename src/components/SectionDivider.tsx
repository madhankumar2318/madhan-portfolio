interface SectionDividerProps {
  accent?: "blue" | "violet";
}

export default function SectionDivider({
  accent = "blue",
}: SectionDividerProps) {
  const isBlue = accent === "blue";

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      aria-hidden="true"
    >
      {/* Fading glowing horizon seam */}
      <div
        className={`h-px w-full max-w-5xl bg-gradient-to-r from-transparent ${
          isBlue ? "via-[#4C8DFF]/45" : "via-[#8B5CF6]/45"
        } to-transparent`}
      />

      {/* Centered glowing micro-accent bead */}
      <div
        className={`absolute -top-[2px] h-[5px] w-16 rounded-full blur-[1px] ${
          isBlue
            ? "bg-[#4C8DFF]/75 shadow-[0_0_16px_rgba(76,141,255,0.7)]"
            : "bg-[#8B5CF6]/75 shadow-[0_0_16px_rgba(139,92,246,0.7)]"
        }`}
      />

      {/* Soft downward light leak melting into section */}
      <div
        className={`absolute top-0 h-20 w-[62%] max-w-2xl rounded-full blur-2xl ${
          isBlue ? "bg-[#4C8DFF]/10" : "bg-[#8B5CF6]/10"
        }`}
      />
    </div>
  );
}
