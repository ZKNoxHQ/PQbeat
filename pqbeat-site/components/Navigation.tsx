'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Overview' },
  { href: '/chains', label: 'L1/L2 Chains' },
  { href: '/wallets', label: 'Wallets' },
  { href: '/protocols', label: 'Protocols' },
  { href: '/tls', label: 'TLS' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/methodology', label: 'Methodology' },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-pq-border bg-pq-bg/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-pq-accent transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-pq-accent/20 blur-xl rounded-full" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight">
                PQ<span className="text-pq-accent">Beat</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs text-pq-text-dim font-mono">
                v0.1
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-pq-accent bg-pq-accent/10 active'
                    : 'text-pq-text-dim hover:text-pq-text hover:bg-pq-surface'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* GitHub Link */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/ZKNoxHQ/PQbeat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pq-text-dim hover:text-pq-text transition-colors text-sm"
            >
              GitHub
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-pq-text-dim hover:text-pq-text"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-pq-border">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? 'text-pq-accent bg-pq-accent/10'
                      : 'text-pq-text-dim hover:text-pq-text hover:bg-pq-surface'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
