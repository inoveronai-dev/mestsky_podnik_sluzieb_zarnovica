import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.15,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function IconPeople(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="2.15" />
      <path d="M4.6 18.4c.45-2.55 2.25-3.9 4.4-3.9s3.95 1.35 4.4 3.9" />
      <circle cx="16.2" cy="8.7" r="1.7" />
      <path d="M14.2 18.4c.25-1.7 1.35-2.8 2.7-2.8 1.2 0 2.15.8 2.55 2.2" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8.2 3.6h2.1l1.15 2.85-1.7 1a11.2 11.2 0 0 0 5.15 5.15l1-1.7 2.85 1.15v2.1a1.6 1.6 0 0 1-1.75 1.6A14.4 14.4 0 0 1 4.55 6.35 1.6 1.6 0 0 1 6.15 4.6h2.05Z" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s6.5-5.7 6.5-10.2a6.5 6.5 0 1 0-13 0C5.5 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2" />
    </svg>
  );
}

export function IconArrow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconChevron(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 7h15" />
      <path d="M9 7V5.4A1.4 1.4 0 0 1 10.4 4h3.2A1.4 1.4 0 0 1 15 5.4V7" />
      <path d="m7.2 7 .7 11.6A1.6 1.6 0 0 0 9.5 20.2h5a1.6 1.6 0 0 0 1.6-1.6L16.8 7" />
      <path d="M10 10.5v6M14 10.5v6" />
    </svg>
  );
}

export function IconRecycle(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 19H4.8a1.8 1.8 0 0 1-1.57-.88 1.8 1.8 0 0 1 0-1.78L7.2 9.5" />
      <path d="m8.3 13.6-1.1-4.1-4.1 1.1" />
      <path d="M11 19h8.2a1.8 1.8 0 0 0 1.56-.89 1.8 1.8 0 0 0 0-1.77l-1.23-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="m9.3 5.8 1.1-1.9A1.8 1.8 0 0 1 12 3a1.8 1.8 0 0 1 1.55.89l3.94 6.84" />
      <path d="m13.4 9.6 4.1 1.1 1.1-4.1" />
    </svg>
  );
}

export function IconCoins(props: IconProps) {
  return (
    <svg {...base(props)}>
      <ellipse cx="9" cy="7" rx="4.6" ry="2.2" />
      <path d="M4.4 7v3.6c0 1.2 2.05 2.2 4.6 2.2s4.6-1 4.6-2.2V7" />
      <path d="M13.6 9.4c2.15.35 4.5 1.15 4.5 2.35v3.5c0 1.2-2.05 2.2-4.6 2.2" />
      <path d="M9 12.8v3.15c0 1.15 1.7 2.05 4 2.2" />
    </svg>
  );
}

export function IconSpeech(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.2 6.2h13.1A1.7 1.7 0 0 1 20 7.9v6.4a1.7 1.7 0 0 1-1.7 1.7H10l-3.6 2.8v-2.8H5.2A1.7 1.7 0 0 1 3.5 14.3V7.9a1.7 1.7 0 0 1 1.7-1.7Z" />
      <path d="M12 9.1v3" />
      <path d="M12 14.3h.01" />
    </svg>
  );
}

export function IconMegaphone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 10.2v3.6l9.2 2.6V7.6L4 10.2Z" />
      <path d="M13.2 8.4c1.7-.55 3.6-1.15 5.5-2.15v11.5c-1.9-1-3.8-1.6-5.5-2.15" />
      <path d="M6.6 14.1v2.05c0 .7.65 1.3 1.4 1.15l2.15-.45" />
    </svg>
  );
}

export function IconTruck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 7.2h10.2V16H3z" />
      <path d="M13.2 10.2H17l3.2 3.1V16h-7" />
      <circle cx="6.6" cy="17.4" r="1.55" />
      <circle cx="17.2" cy="17.4" r="1.55" />
    </svg>
  );
}

export function IconSnowflake(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M2 12h20" />
      <path d="M12 2v20" />
      <path d="m20 16-4-4 4-4" />
      <path d="m4 8 4 4-4 4" />
      <path d="m16 4-4 4-4-4" />
      <path d="m8 20 4-4 4 4" />
    </svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.8" y="5" width="16.4" height="15" rx="2" />
      <path d="M8 3.4V6.6M16 3.4V6.6M3.8 10h16.4" />
    </svg>
  );
}

export function IconHeadset(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 13.2V12a8 8 0 0 1 16 0v1.2" />
      <rect x="3" y="13" width="4.2" height="6.2" rx="1.5" />
      <rect x="16.8" y="13" width="4.2" height="6.2" rx="1.5" />
      <path d="M20.2 17.4v.8A2.4 2.4 0 0 1 17.8 20.6H13" />
    </svg>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 19h14" />
    </svg>
  );
}

export function IconDocuments(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 3.5h6.2L19 8.2V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 7 20V5A1.5 1.5 0 0 1 8.5 3.5H8Z" />
      <path d="M14 3.6V8h4.4" />
      <path d="M9.5 12.2h6.2M9.5 15.6h6.2" />
    </svg>
  );
}

export function IconCemetery(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.4v6.2" />
      <path d="M9.2 6.4h5.6" />
      <path d="M7.2 11.2h9.6v8.2H7.2z" />
      <path d="M5 20.6h14" />
    </svg>
  );
}

export function IconSmartphone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2" />
      <path d="M11 18.2h2" />
    </svg>
  );
}

export function IconMedical(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4.2v15.6" />
      <path d="M4.2 12h15.6" />
    </svg>
  );
}

export function IconTownHall(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 9.2 12 4l8 5.2" />
      <path d="M5.5 9.2V19h13V9.2" />
      <path d="M3.5 19h17" />
      <path d="M9 19v-4.2h6V19" />
    </svg>
  );
}

export function IconExternal(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 6H6.2A1.7 1.7 0 0 0 4.5 7.7v10.1A1.7 1.7 0 0 0 6.2 19.5h10.1a1.7 1.7 0 0 0 1.7-1.7V14" />
      <path d="M13 4.5h6.5V11" />
      <path d="M19.2 4.8 11 13" />
    </svg>
  );
}
