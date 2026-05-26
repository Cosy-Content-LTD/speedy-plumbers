const paths = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <polyline points="9 12 11 14 15 10" />
    </>
  ),
  star: (
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  ),
  pound: (
    <>
      <path d="M18 7a4 4 0 0 0-8 0c0 4 3 4 3 8a3 3 0 0 1-3 3" />
      <line x1="6" y1="13" x2="14" y2="13" />
      <line x1="6" y1="20" x2="18" y2="20" />
    </>
  ),
  boiler: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <line x1="5" y1="9" x2="19" y2="9" />
      <circle cx="12" cy="14" r="2.5" />
      <line x1="9" y1="6" x2="9.01" y2="6" />
      <line x1="12" y1="6" x2="12.01" y2="6" />
      <line x1="15" y1="6" x2="15.01" y2="6" />
    </>
  ),
  drop: (
    <path d="M12 2.69 5.64 9.05a9 9 0 1 0 12.73 0Z" />
  ),
  flame: (
    <path d="M12 2s4 5 4 9a4 4 0 0 1-8 0c0-1 .5-2 1-3-1 1-3 3-3 6a6 6 0 0 0 12 0c0-6-6-12-6-12Z" />
  ),
  tools: (
    <path d="M14.7 6.3a4 4 0 1 0 3 3l-3.2 3.2-2.8-2.8 3-3.4ZM9.5 12 3 18.5 5.5 21l6.5-6.5" />
  ),
  spark: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2v3" />
      <path d="M4.93 6.93l2.12 2.12" />
      <path d="M19.07 6.93 16.95 9.05" />
      <path d="M5 13a7 7 0 1 1 14 0c0 2.5-2 4-3 5H8c-1-1-3-2.5-3-5Z" />
    </>
  ),
  radiator: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <line x1="7" y1="6" x2="7" y2="20" />
      <line x1="11" y1="6" x2="11" y2="20" />
      <line x1="15" y1="6" x2="15" y2="20" />
      <line x1="19" y1="6" x2="19" y2="20" />
      <line x1="3" y1="3" x2="6" y2="3" />
    </>
  ),
  pin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22 6 12 13 2 6" />
    </>
  ),
  check: <polyline points="20 6 9 17 4 12" />,
  arrow: <polyline points="9 6 15 12 9 18" />,
  menu: (
    <>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </>
  ),
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  quote: (
    <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4M19 7h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1" />
  ),
};

export default function Icon({ name, size = 24, color = "currentColor", strokeWidth = 2, className = "", ...rest }) {
  const node = paths[name];
  if (!node) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {node}
    </svg>
  );
}
