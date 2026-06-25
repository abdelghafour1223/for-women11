import type {Metadata} from 'next';
import { Cairo } from 'next/font/google';
import './globals.css'; // Global styles

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
  weight: ['300', '400', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'الانضمام إلى مجموعتنا عبر واتساب',
  description: 'نحن هنا لمساعدتك وتلبية احتياجاتك في أسرع وقت. انضم إلى مجموعتنا على واتساب الآن.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} font-cairo`}>
      <body suppressHydrationWarning className="bg-gray-50 text-gray-800 antialiased font-cairo">
        {children}
      </body>
    </html>
  );
}
