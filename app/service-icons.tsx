import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ProjectDevelopmentIcon(props: IconProps) {
  return <svg {...props} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 33V15a2 2 0 0 1 2-2h20m10 10v10M4 34h15l2 2h6l2-2h15v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-2Z" />
    <path d="M12 17h15m9 7v6H12v-9m5 2-2 2 2 2m7-4 2 2-2 2m-4 0 1-4" />
    <path d="m34 7 2-1 1-2h3l1 2 2 1 2-.2 1.5 2.5-1.2 1.8v2.3l1.2 1.7-1.5 2.6-2-.2-2 1-1 2h-3l-1-2-2-1-2 .2-1.5-2.6 1.2-1.7v-2.3l-1.2-1.8 1.5-2.5 2 .2Z" />
    <circle cx="38.5" cy="12.3" r="3" />
  </svg>;
}

export function EngineeringSupportIcon(props: IconProps) {
  return <svg {...props} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="11" r="4" />
    <path d="M17 24v-2a7 7 0 0 1 14 0v2m-11 1v-3m8 3v-3M14 10a3 3 0 1 0 0 6m20-6a3 3 0 1 1 0 6M8 23v-1a6 6 0 0 1 8-5m24 6v-1a6 6 0 0 0-8-5" />
    <path d="m5 25 6 2-3 12-6-2 3-12Zm38 0-6 2 3 12 6-2-3-12Zm-32 4 6-2 4 1m16 1-6-2-6 1-7 5a2 2 0 0 0 3 3l5-3 8 6m-25-3 10 7a3 3 0 0 0 4 0l1-1m-8-5 8 5a2 2 0 0 0 3-2m-7-3 7 4a2 2 0 0 0 3-2m-6-3 6 4a2 2 0 0 0 3-1l6-3" />
  </svg>;
}
