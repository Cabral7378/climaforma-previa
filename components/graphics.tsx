import { brand } from "../data/site";

const iconPaths = {
  arrow: "M4.5 12h14m-5-5 5 5-5 5",
  down: "M12 5v14m-5-5 5 5 5-5",
  up: "M12 19V5m-5 5 5-5 5 5",
  plus: "M12 5v14M5 12h14",
  menu: "M4 8h16M4 16h16",
  close: "m6 6 12 12M18 6 6 18",
  move: "M3.5 8h16m-4-4 4 4-4 4m5 4h-16m4-4-4 4 4 4",
  sparkles: "M10 3.5c0 4-2.5 6.5-6.5 6.5 4 0 6.5 2.5 6.5 6.5 0-4 2.5-6.5 6.5-6.5-4 0-6.5-2.5-6.5-6.5ZM18 15v6m-3-3h6m-2.5-15v4m-2-2h4",
};

export function Icon({ name, className }: { name: keyof typeof iconPaths | "whatsapp"; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      {name === "whatsapp" ? (
        <>
          <path d="M20.7 11.7a8.7 8.7 0 0 1-12.8 7.7l-4.6 1.2 1.2-4.5a8.7 8.7 0 1 1 16.2-4.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 7.2c-.4-.7-1.2-.4-1.6 0-.8.7-.7 1.9-.2 3a10.8 10.8 0 0 0 5.9 5.7c1.2.5 2.5.3 3.1-.7.3-.5.4-1 .1-1.2l-2.4-1.2c-.3-.2-.6 0-.8.3l-.6.7c-1.3-.5-2.4-1.5-3-2.7l.6-.7c.2-.3.2-.5.1-.8Z" fill="currentColor" />
        </>
      ) : (
        <path d={iconPaths[name]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label={`${brand}, início`}>
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <rect width="48" height="48" rx="13" fill="currentColor" />
        <path d="M10 20h20a4 4 0 1 0-4-4M10 26h27m-24 6h13a4 4 0 1 1-4 4" fill="none" stroke="white" strokeWidth="2.7" strokeLinecap="round" />
      </svg>
      <span>Clima<span className="brand-accent">Forma</span></span>
    </a>
  );
}

export function Airflow({ id, className }: { id: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 1100 520" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".28" stopColor="currentColor" stopOpacity=".52" />
          <stop offset=".66" stopColor="currentColor" stopOpacity=".72" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth=".9">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} d={`M -36 ${475 + i * 3} C 206 ${468 + i * 5} 218 ${192 + i * 6} 486 ${283 + i * 5} S 809 ${464 - i * 3} 1135 ${65 + i * 5}`} />
        ))}
      </g>
    </svg>
  );
}
