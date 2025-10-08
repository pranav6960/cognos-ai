import type {Metadata} from 'next';
import {Geist, Geist_Mono} from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import PageTransition from '@/components/layout/PageTransition';
import { AuthProvider, AuthGate } from '@/hooks/use-auth';
import { FirebaseProvider } from '@/lib/firebase/provider'; // Import the new provider

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Cognos - Your Mind Companion',
  description: 'Mind games and stress relief activities by Cognos',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <FirebaseProvider> {/* Add the FirebaseProvider at the root */}
          <AuthProvider>
            <AuthGate>
              <PageTransition>
                {children}
              </PageTransition>
            </AuthGate>
          </AuthProvider>
        </FirebaseProvider>
        <Toaster />
      </body>
    </html>
  );
}
