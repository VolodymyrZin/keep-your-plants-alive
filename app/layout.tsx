import type { Metadata } from 'next';
import { Literata, Manrope, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import css from './layout.module.css';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';
import ModalManager from './components/Modals/ModalManager/ModalManager';
import AuthProvider from './components/providers/AuthProvider';
import { Toaster } from 'react-hot-toast';
import QueryProvider from './components/providers/QueryProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-family',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});
const manrope = Manrope({
  variable: '--third-family',
  subsets: ['latin'],
  weight: ['500'],
});
const literata = Literata({
  variable: '--second-family',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Keep Your Plants Alive',
  description:
    'Learn how to care for your plants with practical tips on watering, lighting, and plant health.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable} ${literata.variable}`}
    >
      <body>
        <QueryProvider>
          <AuthProvider>
            <div className={css.layout}>
              <div className={css.layoutWrapper}>
                <div className={css.header}>
                  <Header />
                </div>
                <div className={css.content}>
                  {children}
                  {/* <ModalManager /> */}
                </div>
              </div>
              <Footer />
            </div>
            <Toaster />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
