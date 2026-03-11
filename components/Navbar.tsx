'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/success-stories', label: 'Results' },
  { href: '/countries', label: 'Countries' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderColor: 'rgba(10,36,97,0.08)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: '#0a2461' }}
            >
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 11, color: '#c9910d', letterSpacing: '0.05em' }}>
                IGI
              </span>
            </div>
            <div className="leading-none">
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: '#0a2461', letterSpacing: '-0.02em' }}>
                IGI Immigration
              </span>
              <p style={{ fontSize: 10, color: '#9ca3af', letterSpacing: '0.12em', marginTop: 2 }}>KURUKSHETRA</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: active ? '#0a2461' : '#6b7280',
                    background: active ? '#eef2ff' : 'transparent',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="tel:09896841180"
              className="text-xs font-medium transition-colors hover:opacity-70"
              style={{ color: '#0a2461', fontFamily: 'var(--font-body)' }}
            >
              098968 41180
            </a>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:brightness-110"
              style={{ background: '#c9910d', fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}
            >
              Free Counselling
            </Link>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/contact"
              className="px-3 py-2 rounded-lg text-xs font-semibold text-white"
              style={{ background: '#c9910d' }}
            >
              Free Session
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="w-9 h-9 flex items-center justify-center rounded-lg"
              style={{ background: '#f5f5f5' }}
            >
              {open ? (
                <svg className="w-4 h-4" fill="none" stroke="#1a1a2e" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="#1a1a2e" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t pb-4 pt-3 space-y-1" style={{ borderColor: 'rgba(10,36,97,0.08)' }}>
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center px-4 py-3 rounded-xl text-sm transition-all"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: active ? '#0a2461' : '#4b5563',
                    background: active ? '#eef2ff' : 'transparent',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
            <div className="pt-2 px-4 flex items-center gap-3">
              <a
                href="tel:09896841180"
                className="text-sm font-medium"
                style={{ color: '#0a2461' }}
              >
                📞 098968 41180
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
