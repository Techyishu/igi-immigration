import Link from 'next/link';

const stories = [
  { name: 'Aman Sharma', score: 'IELTS 8.0', dest: 'Canada 🇨🇦', purpose: 'Express Entry PR', quote: 'The personalized feedback on my writing module was the game-changer. IGI genuinely cares about your score — not just your enrollment fee.' },
  { name: 'Priya Kaur', score: 'PTE 79+', dest: 'Australia 🇦🇺', purpose: 'Skilled Migration', quote: 'Failed PTE twice before joining IGI. Their structured approach and daily practice got me to 79+ in my very next attempt. Incredible.' },
  { name: 'Rahul Singh', score: 'IELTS 7.5', dest: 'UK 🇬🇧', purpose: 'Work Visa', quote: 'Professional team that handled both my IELTS training and UK visa filing. End-to-end service that actually works.' },
  { name: 'Simran Verma', score: 'IELTS 8.5', dest: 'Canada 🇨🇦', purpose: 'Express Entry', quote: 'Scored 8.5 on my very first attempt. The mock tests and speaking sessions at IGI are no joke — they mirror the real exam perfectly.' },
  { name: 'Vikram Mehta', score: 'PTE 82', dest: 'Australia 🇦🇺', purpose: 'Permanent Residency', quote: 'Highest PTE score in my batch. The faculty teaches you exactly what the AI scoring system looks for. That insider knowledge makes all the difference.' },
  { name: 'Neha Gupta', score: 'IELTS 7.0', dest: 'Germany 🇩🇪', purpose: 'Student Visa', quote: 'IGI not only helped me with IELTS but guided me through the entire German university application. They went far beyond what I expected.' },
  { name: 'Harpreet Sandhu', score: 'IELTS 7.5', dest: 'New Zealand 🇳🇿', purpose: 'Work Permit', quote: 'From coaching to visa filing, everything was handled by one team. I am now settled in New Zealand. Could not have done this without IGI.' },
  { name: 'Ranjit Dhaliwal', score: 'PTE 76', dest: 'UK 🇬🇧', purpose: 'Student Visa', quote: 'The weekend batch fit perfectly around my job. Cleared PTE in 6 weeks flat. The faculty is patient, thorough, and genuinely invested in you.' },
  { name: 'Pooja Sharma', score: 'IELTS 8.0', dest: 'USA 🇺🇸', purpose: 'F-1 Student Visa', quote: "Got into my dream US university with an 8.0 band. IGI's study plan was incredibly structured — one hour with their writing coach is worth ten hours alone." },
];

const highlights = [
  { n: '500+', label: 'Success Stories' },
  { n: '8.5', label: 'Top IELTS Band' },
  { n: '82', label: 'Top PTE Score' },
  { n: '10+', label: 'Countries' },
];

export default function SuccessStoriesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-32 overflow-hidden" style={{ background: '#060f2e' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 30% 60%, rgba(14,47,110,0.6) 0%, transparent 65%)' }} />
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(80px, 18vw, 240px)', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.035)', lineHeight: 1, letterSpacing: '-0.06em', userSelect: 'none', display: 'flex', alignItems: 'center' }}>
          500+
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>RESULTS</p>
          <h1
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px, 6vw, 80px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 24 }}
          >
            Real students.<br />Real scores.<br /><span style={{ color: '#c9910d' }}>Real visas.</span>
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mt-12">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl p-5 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: '#c9910d', letterSpacing: '-0.04em' }}>{h.n}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(180,195,255,0.45)', letterSpacing: '0.06em', marginTop: 4 }}>{h.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stories grid ── */}
      <section className="py-16 sm:py-24" style={{ background: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Masonry-like: 3-col with varied heights via content */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {stories.map((s, i) => (
              <div
                key={s.name}
                className="break-inside-avoid rounded-2xl overflow-hidden"
                style={{
                  background: '#fff',
                  border: `1px solid ${i === 0 || i === 4 ? 'rgba(201,145,13,0.2)' : 'rgba(10,36,97,0.07)'}`,
                }}
              >
                {/* Color bar */}
                <div
                  className="h-1"
                  style={{ background: i === 0 || i === 4 ? '#c9910d' : i % 3 === 0 ? '#0a2461' : 'transparent' }}
                />
                <div className="p-6">
                  {/* Score badge */}
                  <div className="flex items-start justify-between mb-5">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                      style={{
                        background: s.score.startsWith('IELTS') ? '#060f2e' : '#fff8ec',
                        color: s.score.startsWith('IELTS') ? '#c9910d' : '#c9910d',
                        border: s.score.startsWith('IELTS') ? 'none' : '1px solid rgba(201,145,13,0.3)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      🏆 {s.score}
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 13 }}>{s.dest.split(' ').pop()}</span>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <svg key={si} className="w-3.5 h-3.5" fill="#c9910d" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#4b5563', lineHeight: 1.75, marginBottom: 20 }}>
                    "{s.quote}"
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'rgba(10,36,97,0.06)' }}>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0"
                      style={{ background: '#060f2e', color: '#c9910d', fontFamily: 'var(--font-display)', fontWeight: 700 }}
                    >
                      {s.name[0]}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: '#0a2461' }}>{s.name}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#9ca3af' }}>{s.purpose} · {s.dest}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-24" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl px-10 py-16 sm:px-16 text-center"
            style={{ background: '#060f2e' }}
          >
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 12 }}>YOUR TURN</p>
            <h2
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(26px, 4vw, 56px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 16 }}
            >
              Your success story<br />starts today.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(180,195,255,0.6)', marginBottom: 28, maxWidth: 400, margin: '0 auto 28px' }}>
              Join 500+ students who built their global futures through IGI Immigration.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110"
                style={{ background: '#c9910d', fontFamily: 'var(--font-display)' }}
              >
                Book Free Counselling →
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 rounded-xl font-semibold transition-all hover:bg-white/10"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(200,210,255,0.8)', fontFamily: 'var(--font-display)' }}
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
