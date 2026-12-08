import type { ReactNode } from "react";

const shapes = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  moon: <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  plus: <path d="M12 5v14M5 12h14" />,
  chat: <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3.5 6h.01M12 11h.01m3.49 0h.01" />,
  calendarOff: <path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h16M8 3v4m8-4v4m-6 6.5 4 4m0-4-4 4" />,
  calendarCheck: <path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h16M8 3v4m8-4v4m-7 8 2 2 4-4" />,
  reception: <path d="M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM6.5 16a5.5 5.5 0 0 1 11 0M3 16h18v4H3z" />,
  megaphone: <path d="M4 10v4h3l8 4V6l-8 4H4Zm14-1a4 4 0 0 1 0 6M7 14l1 5h2" />,
  conversationOff: <path d="M5 12a7 7 0 0 1 11.9-5M19 12a7 7 0 0 1-11.9 5M17 3v4h-4M7 21v-4h4M4 4l16 16" />,
  location: <path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  bell: <path d="M6 16v-5a6 6 0 1 1 12 0v5l2 2H4l2-2Zm4 4a2 2 0 0 0 4 0" />,
  followUp: <path d="M5 12a7 7 0 0 1 11.9-5M19 12a7 7 0 0 1-11.9 5M17 3v4h-4M7 21v-4h4" />,
  person: <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM5 20a7 7 0 0 1 14 0" />,
  clock: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 4.5V12l3 2" />,
  mic: <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 8a6 6 0 0 0 12 0m-6 6v4m-3 0h6" />,
  calendarSwap: <path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h16M8 3v4m8-4v4m-8 7h7l-2-2m3 5H9l2 2" />,
  globe: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />,
  image: <path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm0 12 4.5-4.5L13 15l2.5-2.5L20 17M15.5 8.5h.01" />,
  report: <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5M9 17v-3m3 3v-5m3 5v-2" />,
  shield: <path d="M12 3 5 6v5.5c0 4.3 3 7.7 7 9.5 4-1.8 7-5.2 7-9.5V6l-7-3Zm-3 9 2 2 4-4" />,
  sparkle: <path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  search: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></>,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10 18.5h4m-3.5-13h3" /></>,
  tooth: <path d="M12 4.2C8 1 4.2 3.7 4.2 8c0 2.6 1.4 4.1 2 7.2.5 2.9 1.1 5.8 2.7 5.8 1.5 0 1.1-6.2 3.1-6.2s1.6 6.2 3.1 6.2c1.6 0 2.2-2.9 2.7-5.8.6-3.1 2-4.6 2-7.2 0-4.3-3.8-7-7.8-3.8Z" />,
  whatsapp: <><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5l-4.4 1.2 1.2-4.3a8.5 8.5 0 1 1 15.8-4.4Z" /><path d="M9 8.5c-.6.6-.4 1.8.7 3.2.9 1.2 2.5 2.5 3.8 2.9 1 .3 1.8-.1 2-.8l-1.8-1.2-.8.8c-1.2-.6-2.1-1.6-2.7-2.8l.7-.7-1-1.8Z" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className ?? ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {shapes[name]}
    </svg>
  );
}
