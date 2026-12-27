import type { SVGProps } from "react";

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function LeetcodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.5 3.5 6.8 9.2a4.2 4.2 0 0 0 0 5.9l4.2 4.2a4.2 4.2 0 0 0 5.9 0l1.9-1.9" />
      <path d="M15.2 6.2 12 9.4" />
      <path d="M11 13h8.5" />
    </svg>
  );
}

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient
          id="brand-mk-bg"
          x1="6"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0E1B3D" />
          <stop offset="100%" stopColor="#040917" />
        </linearGradient>
        <linearGradient
          id="brand-mk-border"
          x1="3"
          y1="3"
          x2="61"
          y2="61"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4C8DFF" />
          <stop offset="55%" stopColor="#6F7EFF" />
          <stop offset="100%" stopColor="#9270FF" />
        </linearGradient>
        <linearGradient
          id="brand-mk-accent"
          x1="38"
          y1="20"
          x2="52"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#5CA3FF" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
        <radialGradient id="brand-mk-glow" cx="0.22" cy="0.2" r="0.72">
          <stop offset="0%" stopColor="#4C8DFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#4C8DFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brand-mk-bg)" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brand-mk-glow)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke="url(#brand-mk-border)"
        strokeWidth="2.5"
      />
      <path
        d="M13 44V20L21 32.5L29 20V44"
        stroke="#F5F7FA"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50.5 20L38.5 32L50.5 44"
        stroke="url(#brand-mk-accent)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37.5 20V44"
        stroke="#F5F7FA"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SkillOutlineIconProps extends React.SVGProps<SVGSVGElement> {
  children: React.ReactNode;
}

/** Shared 24x24 outline frame keeping skill and issuer icons uniform in weight. */
function SkillOutlineIcon({
  children,
  className = "h-4 w-4",
  ...props
}: SkillOutlineIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Outline coffee cup with twin steam wisps representing Java. */
export function JavaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M5 10.5h10.5v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4Z" />
      <path d="M15.5 11.5H17a2.2 2.2 0 0 1 0 4.4h-1.5" />
      <path d="M4.5 21.5h12" />
      <path d="M8.5 3.5c1.1 1.2-1.1 2.4 0 3.6" />
      <path d="M12.5 3.5c1.1 1.2-1.1 2.4 0 3.6" />
    </SkillOutlineIcon>
  );
}

/** Hexagonal Spring Boot mark with leaf motif. */
export function SpringBootIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
      <path d="M16 8.5c-4.2.4-7.2 3.1-7.5 7.2 3.9-.2 7.1-2.9 7.5-7.2Z" />
      <path d="M8.5 15.7 13.2 11" />
    </SkillOutlineIcon>
  );
}

/** Container whale silhouette representing Docker. */
export function DockerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <rect x="6" y="8" width="3" height="2.6" rx="0.4" />
      <rect x="10" y="8" width="3" height="2.6" rx="0.4" />
      <rect x="10" y="4.5" width="3" height="2.6" rx="0.4" />
      <rect x="14" y="8" width="3" height="2.6" rx="0.4" />
      <path d="M2.5 12.2h15c1.3 0 2.5-.5 3.3-1.5.7 1 .8 2.2.2 3.4-1.1 2.9-3.9 5.1-8.5 5.1-5.8 0-9.3-3-10-7Z" />
    </SkillOutlineIcon>
  );
}

/** Cloud with smile-arrow arc representing AWS. */
export function AwsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M6.5 14.5h11a3.2 3.2 0 0 0 .3-6.4 4.6 4.6 0 0 0-8.9-1.2A3.6 3.6 0 0 0 6.5 14.5Z" />
      <path d="M5.5 18c4 2.2 9.5 2.2 13.5-.3" />
      <path d="M17.3 17l1.8.6-.5 1.8" />
    </SkillOutlineIcon>
  );
}

/** Diamond commit-branch emblem representing Git. */
export function GitLogoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <rect
        x="5.5"
        y="5.5"
        width="13"
        height="13"
        rx="2.5"
        transform="rotate(45 12 12)"
      />
      <circle cx="11.5" cy="9" r="1.3" />
      <circle cx="11.5" cy="15.5" r="1.3" />
      <circle cx="15.5" cy="12" r="1.3" />
      <path d="M11.5 10.3v3.9" />
      <path d="M12.6 9.8 14.4 11.2" />
    </SkillOutlineIcon>
  );
}

/** Four-pane grid emblem representing Microsoft. */
export function MicrosoftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <rect x="4.5" y="4.5" width="6.2" height="6.2" rx="1" />
      <rect x="13.3" y="4.5" width="6.2" height="6.2" rx="1" />
      <rect x="4.5" y="13.3" width="6.2" height="6.2" rx="1" />
      <rect x="13.3" y="13.3" width="6.2" height="6.2" rx="1" />
    </SkillOutlineIcon>
  );
}

/** Open academic textbook emblem representing NPTEL coursework. */
export function NptelIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M12 7v12.5" />
      <path d="M3.5 5.5A6.5 6.5 0 0 1 12 7a6.5 6.5 0 0 1 8.5-1.5v12.5A6.5 6.5 0 0 0 12 19.5a6.5 6.5 0 0 0-8.5-1.5Z" />
      <path d="M6.8 9.8h2.4" />
      <path d="M14.8 9.8h2.4" />
    </SkillOutlineIcon>
  );
}

/** Upward chevron over U monogram representing Udemy. */
export function UdemyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="m7.5 7.4 4.5-3.8 4.5 3.8" />
      <path d="M7 10.2v5a5 5 0 0 0 10 0v-5" />
    </SkillOutlineIcon>
  );
}

/** Geometric A-slash monogram representing Anthropic. */
export function AnthropicIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M4.6 19 8.6 5.5l4 13.5" />
      <path d="M6.1 14.5h5" />
      <path d="M14.6 5.5 19.2 19" />
    </SkillOutlineIcon>
  );
}

/** Hexagon wrapping H-cursor emblem representing HackerRank. */
export function HackerRankIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <SkillOutlineIcon {...props}>
      <path d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3Z" />
      <path d="M8.2 8.2v7.6" />
      <path d="M12.8 8.2v7.6" />
      <path d="M8.2 12h4.6" />
      <path d="M14.8 15.4h1.7" />
    </SkillOutlineIcon>
  );
}
