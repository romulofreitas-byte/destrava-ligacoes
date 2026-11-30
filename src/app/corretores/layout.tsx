import type { ReactNode } from 'react';
import { Sora } from 'next/font/google';
import './wdl.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export default function CorretoresLayout({ children }: { children: ReactNode }) {
  return <div className={`${sora.className} wdl-navy bg-[#0B1E3F] text-white`}>{children}</div>;
}
