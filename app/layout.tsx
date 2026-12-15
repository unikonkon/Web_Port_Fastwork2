import type { Metadata, Viewport } from 'next';
import { Bai_Jamjuree, Kanit, Unbounded } from 'next/font/google';
import './globals.css';

const display = Unbounded({ subsets: ['latin'], weight: ['600', '800', '900'], variable: '--f-display', display: 'swap' });
const heading = Kanit({ subsets: ['thai', 'latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--f-heading', display: 'swap' });
const body = Bai_Jamjuree({ subsets: ['thai', 'latin'], weight: ['400', '500', '600', '700'], variable: '--f-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'MITI — ช้อปข้าม 4 มิติ',
  description: 'ร้านค้าออนไลน์ที่แต่ละหมวดสินค้าเป็นโลกของตัวเอง เลื่อนเพื่อบินผ่านประตูวาร์ปไปเลือกแกดเจ็ต แฟชั่น ของแต่งบ้าน และอาหาร',
};

export const viewport: Viewport = {
  themeColor: '#170b33',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${display.variable} ${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
