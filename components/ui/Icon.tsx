export type IconName =
  | "users"
  | "upload"
  | "clipboard-check"
  | "calendar"
  | "link"
  | "megaphone"
  | "bell"
  | "book"
  | "eye"
  | "folder"
  | "inbox"
  | "bar-chart"
  | "key"
  | "gear"
  | "sparkle"
  | "shield-check"
  | "rocket"
  | "graduation-cap"
  | "clipboard-list"
  | "sliders";

const PATHS: Record<IconName, React.ReactNode> = {
  users: (
    <>
      <circle cx="8.5" cy="7.5" r="3" />
      <circle cx="16" cy="8.5" r="2.3" />
      <path d="M3.5 20c.5-3.5 2.8-5.5 5-5.5s4.5 2 5 5.5" />
      <path d="M14.5 14.8c1.8.2 3.3 1.9 3.7 4.7" />
    </>
  ),
  upload: (
    <>
      <path d="M12 15V4M8 8l4-4 4 4" />
      <path d="M4.5 15v3a1.5 1.5 0 0 0 1.5 1.5h12A1.5 1.5 0 0 0 19.5 18v-3" />
    </>
  ),
  "clipboard-check": (
    <>
      <rect x="6" y="4.5" width="12" height="16" rx="1.5" />
      <path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5" />
      <path d="M9 12.5l2 2 4-4.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
      <path d="M8 13.5h2M14 13.5h2M8 17h2" />
    </>
  ),
  link: (
    <>
      <path d="M10 14.5 14.5 10" />
      <path d="M9 15.5 6.8 17.7a3 3 0 0 1-4.2-4.2L5 11.3" />
      <path d="M15 9l2.2-2.2a3 3 0 1 0-4.2-4.2L10.8 4.8" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3.5 10v4a1 1 0 0 0 1 1h1.7l7.3 3.5V5.5L6.2 9H4.5a1 1 0 0 0-1 1Z" />
      <path d="M18 8.5a4 4 0 0 1 0 7" />
    </>
  ),
  bell: (
    <>
      <path d="M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 14 6 10Z" />
      <path d="M10 19.5a2 2 0 0 0 4 0" />
    </>
  ),
  book: (
    <>
      <path d="M4.5 5.5A1.5 1.5 0 0 1 6 4h6v16H6a1.5 1.5 0 0 1-1.5-1.5v-13Z" />
      <path d="M19.5 5.5A1.5 1.5 0 0 0 18 4h-6v16h6a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </>
  ),
  folder: (
    <path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2 2.5h8A1.5 1.5 0 0 1 20.5 9v8A1.5 1.5 0 0 1 19 18.5H5A1.5 1.5 0 0 1 3.5 17v-10.5Z" />
  ),
  inbox: (
    <>
      <path d="M3.5 12h4.7l1.5 2.5h4.6l1.5-2.5h4.7" />
      <path d="M5.2 6 3.5 12v5A1.5 1.5 0 0 0 5 18.5h14a1.5 1.5 0 0 0 1.5-1.5v-5L18.8 6a1.5 1.5 0 0 0-1.4-1H6.6a1.5 1.5 0 0 0-1.4 1Z" />
    </>
  ),
  "bar-chart": (
    <>
      <path d="M4 20V10M11 20V4M18 20v-7" />
      <path d="M2.5 20h19" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12.5 19 4.5M16.5 7l2 2M13.5 10l1.6 1.6" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.3M12 18.2v2.3M20.5 12h-2.3M5.8 12H3.5M17.8 6.2l-1.6 1.6M7.8 16.2l-1.6 1.6M17.8 17.8l-1.6-1.6M7.8 7.8 6.2 6.2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5c.6 3 1.8 4.2 4.8 4.8-3 .6-4.2 1.8-4.8 4.8-.6-3-1.8-4.2-4.8-4.8 3-.6 4.2-1.8 4.8-4.8Z" />
      <path d="M18.5 15c.3 1.5.9 2.1 2.4 2.4-1.5.3-2.1.9-2.4 2.4-.3-1.5-.9-2.1-2.4-2.4 1.5-.3 2.1-.9 2.4-2.4Z" />
    </>
  ),
  "shield-check": (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-2.5Z" />
      <path d="M9 12l2 2 4-4.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 3.5c2.8 1.6 4.5 4.6 4.5 8.5 0 2-.6 3.6-1.3 4.8L12 20l-3.2-3.2c-.7-1.2-1.3-2.8-1.3-4.8 0-3.9 1.7-6.9 4.5-8.5Z" />
      <circle cx="12" cy="11" r="1.6" />
      <path d="M8.5 16 6 15l-1-3.5M15.5 16l2.5-1 1-3.5" />
    </>
  ),
  "graduation-cap": (
    <>
      <path d="M2.5 9 12 5l9.5 4-9.5 4-9.5-4Z" />
      <path d="M6.5 11v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4" />
    </>
  ),
  "clipboard-list": (
    <>
      <rect x="6" y="4.5" width="12" height="16" rx="1.5" />
      <path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5" />
      <path d="M9 11.5h6M9 14.5h6M9 17.5h4" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 6h9M17 6h3M4 12h3M9 12h11M4 18h13M19 18h1" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="7" cy="12" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}
