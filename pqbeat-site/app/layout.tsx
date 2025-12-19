import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'PQBeat — Post-Quantum Readiness Tracker',
  description: 'Tracking the post-quantum cryptography readiness of the Ethereum ecosystem. Only deployed capabilities, no roadmaps.',
  keywords: ['post-quantum', 'cryptography', 'ethereum', 'blockchain', 'security', 'ML-DSA', 'Falcon', 'ZKNOX'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-pq-bg text-pq-text antialiased">
        <div className="grid-bg min-h-screen">
          <Navigation />
          <main className="container mx-auto px-4 py-8 max-w-7xl">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
