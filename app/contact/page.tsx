'use client';

import { useState } from 'react';

const infos = [
  {
    icon: '📍',
    label: 'Office',
    value: 'DD Complex, Sco 35-36\nKurukshetra, Haryana 136118',
    href: undefined as string | undefined,
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '098968 41180',
    href: 'tel:09896841180',
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'info@igiimmigration.com',
    href: 'mailto:info@igiimmigration.com',
  },
  {
    icon: '🕐',
    label: 'Hours',
    value: 'Mon–Fri: 9 AM – 6 PM\nSat: 10 AM – 4 PM\nSun: Closed',
    href: undefined as string | undefined,
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden" style={{ background: '#060f2e' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(14,47,110,0.7) 0%, transparent 65%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>
            GET IN TOUCH
          </p>
          <h1
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(32px, 6vw, 72px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 18 }}
          >
            Let&apos;s talk about<br /><span style={{ color: '#c9910d' }}>your future.</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(180,195,255,0.6)', maxWidth: 440, lineHeight: 1.7 }}>
            Book a free consultation or send us your details. We respond within 24 hours.
          </p>
        </div>
      </section>

      {/* ── Main contact section ── */}
      <section className="py-16 sm:py-24" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

            {/* ── Form ── */}
            <div>
              <h2
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(22px, 3vw, 36px)', color: '#0a2461', letterSpacing: '-0.04em', marginBottom: 8 }}
              >
                Send us a message
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#9ca3af', marginBottom: 28 }}>
                Fill in the form and one of our certified consultants will reach out shortly.
              </p>

              {sent ? (
                <div
                  className="rounded-2xl p-12 text-center"
                  style={{ background: '#f0fdf4', border: '1px solid rgba(34,197,94,0.2)' }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, color: '#0a2461', marginBottom: 8 }}>
                    Message sent!
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#6b7280', marginBottom: 20 }}>
                    We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: '#0a2461', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                        FULL NAME *
                      </label>
                      <input required type="text" placeholder="Your name" className="igi-input" />
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                        PHONE NUMBER *
                      </label>
                      <input required type="tel" placeholder="+91 98968 41180" className="igi-input" />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                      EMAIL ADDRESS
                    </label>
                    <input type="email" placeholder="your@email.com" className="igi-input" />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                      SERVICE INTERESTED IN
                    </label>
                    <select className="igi-input" style={{ color: '#374151' }}>
                      <option value="">Select a service</option>
                      <option>IELTS Coaching</option>
                      <option>PTE Coaching</option>
                      <option>Study Visa</option>
                      <option>Permanent Residency</option>
                      <option>Work Permit</option>
                      <option>Tourist Visa</option>
                      <option>Business Immigration</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                      YOUR MESSAGE
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your goals — we'll take it from there..."
                      className="igi-input"
                      style={{ resize: 'none' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110"
                    style={{ background: '#c9910d', fontFamily: 'var(--font-display)', fontSize: 15 }}
                  >
                    Send Inquiry →
                  </button>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#9ca3af', textAlign: 'center' }}>
                    No spam. We&apos;ll only contact you about your enquiry.
                  </p>
                </form>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="space-y-4">
              {/* Info cards */}
              {infos.map((info) => (
                <div
                  key={info.label}
                  className="flex gap-4 p-5 rounded-2xl"
                  style={{ background: '#faf8f5', border: '1px solid rgba(10,36,97,0.07)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg"
                    style={{ background: '#eef2ff' }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#9ca3af', marginBottom: 4 }}>
                      {info.label.toUpperCase()}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#0a2461', fontWeight: 500 }}
                        className="hover:opacity-70 transition-opacity"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#374151', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919896841180"
                className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:brightness-105"
                style={{ background: '#060f2e', border: '1px solid rgba(37,211,102,0.2)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#25d36620' }}>
                  <svg className="w-5 h-5" fill="#25d366" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: '#fff' }}>Chat on WhatsApp</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#25d366', marginTop: 1 }}>Usually replies in minutes</div>
                </div>
                <svg className="w-4 h-4 ml-auto shrink-0" fill="none" stroke="rgba(255,255,255,0.3)" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>

              {/* Trust badge */}
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #060f2e 0%, #0a2461 100%)', border: '1px solid rgba(201,145,13,0.15)' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 6 }}>
                  Certified Consultants
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(180,195,255,0.55)', lineHeight: 1.6 }}>
                  All our visa consultants are certified professionals with a track record of 95%+ approval rates.
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" fill="#c9910d" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(180,195,255,0.4)', marginLeft: 4 }}>
                    5.0 · 500+ reviews
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
