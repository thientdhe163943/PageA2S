import type { ReactNode } from 'react';
import type { Lang } from '@/types/lang';

/** Hình cờ theo khung 60 x 40. */
const FLAGS: Record<Lang, ReactNode> = {
  vi: (
    <>
      <path fill="#da251d" d="M0 0h60v40H0z" />
      <path fill="#ff0" d="m30 8 2.7 8.3h8.7l-7 5.1 2.6 8.3-7-5.1-7 5.1 2.6-8.3-7-5.1h8.7z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="12" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="7" d="M30 0v40M0 20h60" />
    </>
  ),
  ja: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <circle cx="30" cy="20" r="12" fill="#bc002d" />
    </>
  ),
};

/** Cờ của ngôn ngữ, chỉ để trang trí nên luôn đi kèm tên. Vẽ bằng SVG vì Windows không hiện được cờ emoji. */
export const LangFlag = ({ lang }: { lang: Lang }) => (
  <svg
    viewBox="0 0 60 40"
    aria-hidden
    className="h-3.5 w-[21px] flex-none rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0/0.15)]"
  >
    {FLAGS[lang]}
  </svg>
);
