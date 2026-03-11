import Link from 'next/link';

const services = [
  {
    num: '01',
    title: 'IELTS Coaching',
    badge: 'Most Popular',
    overview: 'The gold standard for English proficiency. Our IELTS program covers all four modules with rigorous daily practice, weekly full-length mock tests, and one-on-one writing feedback.',
    highlights: [
      { label: 'Avg Band Score', val: '7.5+' },
      { label: 'Success Rate', val: '95%' },
    ],
    features: [
      'Reading, Writing, Listening & Speaking',
      'Weekly full-length IELTS mock tests',
      'Personalised writing & speaking feedback',
      'Grammar & vocabulary enhancement',
      'Small batches — max 12 students',
      'Flexible morning / evening timings',
    ],
  },
  {
    num: '02',
    title: 'PTE Test Preparation',
    badge: 'Fast Track',
    overview: 'Computer-based training on real PTE software. We prepare you for every task type — from Repeat Sentence to Describe Image — with proven score-boosting strategies.',
    highlights: [
      { label: 'Avg PTE Score', val: '79+' },
      { label: 'Pass Rate', val: '92%' },
    ],
    features: [
      'PTE Academic & PTE Core',
      'Real exam software simulation',
      'AI-scored practice tests',
      'Speaking, Writing, Reading, Listening',
      'Repeat sentence & describe image focus',
      'Weekend batches available',
    ],
  },
  {
    num: '03',
    title: 'Immigration Consultancy',
    badge: 'Expert Guided',
    overview: 'Full-service immigration support. From the moment you decide to move to the day your visa arrives, our certified consultants handle every step with precision.',
    highlights: [
      { label: 'Visas Issued', val: '5,000+' },
      { label: 'Since', val: '2010' },
    ],
    features: [
      'Profile evaluation & country selection',
      'Student, Work & PR visa processing',
      'SOP and LOR drafting',
      'Document verification',
      'Interview preparation',
      'Post-landing support',
    ],
  },
];

const steps = [
  { n: '01', title: 'Free Consultation', desc: 'Honest profile assessment — no sales pitch, just a clear roadmap.' },
  { n: '02', title: 'Enroll & Train', desc: 'Join the batch that fits your schedule and start improving from day one.' },
  { n: '03', title: 'Mock & Refine', desc: 'Weekly full-length mocks with detailed feedback to close score gaps fast.' },
  { n: '04', title: 'Score & Apply', desc: 'Hit your target band, then hand off to our visa team to handle the rest.' },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-32 overflow-hidden" style={{ background: '#060f2e' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(14,47,110,0.6) 0%, transparent 65%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>WHAT WE DO</p>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <h1
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px, 6vw, 72px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.95 }}
            >
              Three ways<br />we get you<br /><span style={{ color: '#c9910d' }}>there.</span>
            </h1>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(180,195,255,0.65)', lineHeight: 1.7, marginBottom: 24, maxWidth: 420 }}>
                IELTS, PTE, Visa Consultancy — one institute, one team, end-to-end support from your first mock test to your visa approval.
              </p>
              <div className="flex gap-8">
                {[['98%', 'Success Rate'], ['5,000+', 'Visas'], ['2010', 'Est.']].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: '-0.04em' }}>{n}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(180,195,255,0.4)', letterSpacing: '0.08em', marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service detail sections ── */}
      {services.map((s, i) => (
        <section
          key={s.num}
          className="py-16 sm:py-24"
          style={{ background: i % 2 === 0 ? '#fff' : '#faf8f5' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-20 items-start">
              {/* Left */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 12, color: '#c9910d', letterSpacing: '0.08em' }}
                  >
                    {s.num}
                  </span>
                  <div style={{ flex: 1, height: 1, background: 'rgba(10,36,97,0.1)' }} />
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: '#eef2ff', color: '#0a2461', fontFamily: 'var(--font-body)' }}
                  >
                    {s.badge}
                  </span>
                </div>
                <h2
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: '#0a2461', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 16 }}
                >
                  {s.title}
                </h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#6b7280', lineHeight: 1.75, marginBottom: 28, maxWidth: 520 }}>
                  {s.overview}
                </p>

                {/* Feature grid */}
                <div className="grid sm:grid-cols-2 gap-3">
                  {s.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-start gap-3 py-3 px-4 rounded-xl"
                      style={{ background: i % 2 === 0 ? '#f9f8ff' : '#fff', border: '1px solid rgba(10,36,97,0.06)' }}
                    >
                      <svg className="w-4 h-4 mt-0.5 shrink-0" fill="#c9910d" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#374151' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="lg:sticky lg:top-24">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {s.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-2xl p-6 text-center"
                      style={{ background: '#060f2e' }}
                    >
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 36, color: '#c9910d', letterSpacing: '-0.04em' }}>
                        {h.val}
                      </div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(180,195,255,0.5)', marginTop: 6, letterSpacing: '0.06em' }}>
                        {h.label.toUpperCase()}
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="block text-center py-4 rounded-2xl font-semibold text-white transition-all hover:brightness-110"
                  style={{ background: '#c9910d', fontFamily: 'var(--font-display)', fontSize: 15 }}
                >
                  Enroll in {s.title} →
                </Link>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#9ca3af', textAlign: 'center', marginTop: 10 }}>
                  Free consultation — no commitment required
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── How it works ── */}
      <section className="py-16 sm:py-24" style={{ background: '#060f2e' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 12 }}>THE PROCESS</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 40 }}>
            From zero to visa in 4 steps.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="p-6 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, color: '#c9910d', letterSpacing: '-0.05em', lineHeight: 1, marginBottom: 16 }}>
                  {step.n}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#fff', letterSpacing: '-0.02em', marginBottom: 8 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(180,195,255,0.5)', lineHeight: 1.6 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110"
              style={{ background: '#c9910d', fontFamily: 'var(--font-display)' }}
            >
              Start with a free session →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
