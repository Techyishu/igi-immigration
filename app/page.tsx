import Link from 'next/link';

/* ─── Marquee items ─── */
const ticker = ['IELTS COACHING', 'PTE PREPARATION', 'STUDENT VISA', 'PERMANENT RESIDENCY', 'WORK PERMIT', 'CANADA', 'AUSTRALIA', 'UK', 'USA', 'GERMANY', 'NEW ZEALAND'];

/* ─── Services rows ─── */
const services = [
  {
    num: '01',
    title: 'IELTS Coaching',
    desc: 'Master all four modules—Reading, Writing, Listening, Speaking—with our expert-led batches, personalised feedback, and weekly full-length mock tests.',
    tags: ['Band 7.5+ avg', 'Weekly mocks', 'Small batches'],
  },
  {
    num: '02',
    title: 'PTE Test Prep',
    desc: 'Computer-based training on real PTE exam software. Structured strategies for every task type — from Repeat Sentence to Describe Image.',
    tags: ['79+ avg score', 'Real software', 'AI-scored tests'],
  },
  {
    num: '03',
    title: 'Visa Consultancy',
    desc: 'End-to-end support from profile evaluation to visa approval. 5,000+ successful applications since 2010 across study, work, and PR pathways.',
    tags: ['5,000+ visas', 'All countries', 'SOP drafting'],
  },
];

/* ─── Stats ─── */
const stats = [
  { n: '500+', label: 'Students Placed' },
  { n: '95%', label: 'Success Rate' },
  { n: '10+', label: 'Countries' },
  { n: '8+', label: 'Years' },
];

/* ─── Countries ─── */
const countries = [
  { name: 'Canada', flag: '🇨🇦', href: '/countries' },
  { name: 'Australia', flag: '🇦🇺', href: '/countries' },
  { name: 'United Kingdom', flag: '🇬🇧', href: '/countries' },
  { name: 'USA', flag: '🇺🇸', href: '/countries' },
  { name: 'Germany', flag: '🇩🇪', href: '/countries' },
  { name: 'New Zealand', flag: '🇳🇿', href: '/countries' },
];

/* ─── Batches ─── */
const batches = [
  { name: 'IELTS Master', tag: 'Evening', time: '4–7 PM', date: 'Oct 15', fill: 90 },
  { name: 'PTE FastTrack', tag: 'Morning', time: '8–11 AM', date: 'Oct 12', fill: 40 },
  { name: 'IELTS Pro', tag: 'Mid-Day', time: '12–3 PM', date: 'Oct 20', fill: 70 },
  { name: 'Weekend Special', tag: 'Weekend', time: '10 AM–5 PM', date: 'Oct 14', fill: 20 },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote: 'The personalized feedback on my writing module was the key. IGI genuinely cares about your score — not just your enrollment.',
    name: 'Aman Sharma',
    detail: 'IELTS 8.0 Band · Canada PR',
  },
  {
    quote: 'Failed PTE twice before IGI. Their structured approach and daily practice sessions helped me hit 79+ in my very next attempt.',
    name: 'Priya Kaur',
    detail: 'PTE 79+ · Australia Migration',
  },
  {
    quote: 'From IELTS coaching to filing my UK work visa — IGI handled everything. Professional, fast, and genuinely effective.',
    name: 'Rahul Singh',
    detail: 'IELTS 7.5 Band · UK Work Visa',
  },
];

export default function Home() {
  return (
    <>
      {/* ══════════════ HERO ══════════════ */}
      <section
        className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden"
        style={{ background: '#060f2e' }}
      >
        {/* Subtle noise/grain via radial gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 60% 30%, rgba(14,47,110,0.5) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 90% 80%, rgba(201,145,13,0.08) 0%, transparent 60%)',
          }}
        />
        {/* Faint grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
          <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-center">

            {/* ── Left ── */}
            <div>
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wide"
                style={{ borderColor: 'rgba(201,145,13,0.35)', color: '#f0b429', background: 'rgba(201,145,13,0.07)' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: '#f0b429' }}
                />
                IELTS · PTE · IMMIGRATION · KURUKSHETRA
              </div>

              {/* Headline */}
              <h1
                className="display text-[2.6rem] sm:text-[3.5rem] lg:text-[5rem] text-white mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95 }}
              >
                Your dream
                <br />
                <span style={{ color: '#c9910d' }}>destination</span>
                <br />
                starts here.
              </h1>

              <p
                className="text-sm sm:text-base mb-8 max-w-lg leading-relaxed"
                style={{ color: 'rgba(200,210,255,0.75)' }}
              >
                Expert IELTS, PTE coaching and immigration consultancy in Kurukshetra. 500+ students placed in 10+ countries over 8 years.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-12">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110"
                  style={{ background: '#c9910d', fontFamily: 'var(--font-display)', boxShadow: '0 0 0 0 #c9910d' }}
                >
                  Book Free Counselling
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="tel:09896841180"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all hover:bg-white/10"
                  style={{ color: 'rgba(200,210,255,0.9)', border: '1px solid rgba(255,255,255,0.12)' }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  098968 41180
                </a>
              </div>

              {/* Mini stats row */}
              <div className="flex flex-wrap gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}
                    >
                      {s.n}
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(180,195,255,0.6)', marginTop: 3, fontFamily: 'var(--font-body)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right: Styled stat visual ── */}
            <div className="hidden lg:block relative">
              {/* Ghost number */}
              <span
                className="ghost-number"
                style={{ top: -20, right: -30, fontSize: 180, color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.04)' }}
              >
                95
              </span>

              {/* Main card */}
              <div
                className="relative rounded-2xl p-8"
                style={{ border: '1px solid rgba(201,145,13,0.2)', background: 'rgba(255,255,255,0.03)' }}
              >
                {/* Dot grid decoration */}
                <div className="absolute top-5 right-5 grid grid-cols-4 gap-1.5">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
                  ))}
                </div>

                <div style={{ color: 'rgba(180,195,255,0.5)', fontSize: 11, fontFamily: 'var(--font-body)', letterSpacing: '0.1em', marginBottom: 8 }}>
                  SUCCESS RATE
                </div>
                <div
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 88, color: '#c9910d', letterSpacing: '-0.06em', lineHeight: 1 }}
                >
                  95%
                </div>
                <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 4, marginTop: 16, marginBottom: 24 }}>
                  <div style={{ width: '95%', height: '100%', background: 'linear-gradient(90deg, #c9910d, #f0b429)', borderRadius: 4 }} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[['500+', 'Students'], ['10+', 'Countries'], ['8+', 'Years'], ['5k+', 'Visas']].map(([n, l]) => (
                    <div
                      key={l}
                      className="rounded-xl p-4"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: '#fff', letterSpacing: '-0.03em' }}>{n}</div>
                      <div style={{ fontSize: 11, color: 'rgba(180,195,255,0.5)', fontFamily: 'var(--font-body)', marginTop: 2 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-5 -left-5 px-4 py-3 rounded-xl flex items-center gap-3"
                style={{ background: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{ background: '#f0fdf4' }}
                >
                  ✓
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: '#0a2461' }}>Verified Institute</div>
                  <div style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'var(--font-body)' }}>Kurukshetra, Haryana</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #060f2e)' }}
        />
      </section>

      {/* ══════════════ MARQUEE ══════════════ */}
      <div
        className="marquee-outer py-4 border-y"
        style={{ background: '#0a2461', borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="marquee-track">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.14em',
                color: i % 3 === 0 ? '#c9910d' : 'rgba(255,255,255,0.45)',
                paddingRight: '3rem',
              }}
            >
              {item}
              <span style={{ color: '#c9910d', opacity: 0.5 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════ SERVICES ══════════════ */}
      <section className="py-20 sm:py-28" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p
                style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 10 }}
              >
                WHAT WE DO
              </p>
              <h2
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 5vw, 52px)', color: '#0a2461', letterSpacing: '-0.04em', lineHeight: 1 }}
              >
                Three services.<br />One destination.
              </h2>
            </div>
            <Link
              href="/services"
              className="link-arrow text-sm font-medium shrink-0 self-start sm:self-auto"
              style={{ color: '#0a2461', fontFamily: 'var(--font-body)' }}
            >
              View all services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Service rows */}
          <div>
            {services.map((s, i) => (
              <div
                key={s.num}
                className="group flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-10 py-8 border-t cursor-pointer transition-all hover:bg-gray-50 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 rounded-xl"
                style={{ borderColor: 'rgba(10,36,97,0.08)' }}
              >
                {/* Number */}
                <div
                  className="shrink-0 mt-1"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13, color: i === 0 ? '#c9910d' : 'rgba(10,36,97,0.2)', letterSpacing: '0.05em', width: 28 }}
                >
                  {s.num}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(20px, 3vw, 26px)', color: '#0a2461', letterSpacing: '-0.03em', marginBottom: 10 }}
                      >
                        {s.title}
                      </h3>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#6b7280', lineHeight: 1.7, maxWidth: 480 }}>
                        {s.desc}
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="shrink-0 self-start sm:self-center px-5 py-2.5 rounded-lg text-sm font-semibold border transition-all hover:bg-navy hover:text-white hover:border-navy group-hover:border-navy group-hover:text-navy"
                      style={{ fontFamily: 'var(--font-body)', borderColor: 'rgba(10,36,97,0.2)', color: '#0a2461' }}
                    >
                      Enroll →
                    </Link>
                  </div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{ background: '#f0f4ff', color: '#0a2461', fontFamily: 'var(--font-body)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t" style={{ borderColor: 'rgba(10,36,97,0.08)' }} />
          </div>
        </div>
      </section>

      {/* ══════════════ STATS BAND ══════════════ */}
      <section className="py-16 sm:py-24 relative overflow-hidden" style={{ background: '#060f2e' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 100% at 50% 50%, rgba(14,47,110,0.4) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center ${i < 3 ? 'lg:border-r' : ''}`} style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(40px, 8vw, 80px)', color: '#fff', letterSpacing: '-0.05em', lineHeight: 1 }}
                >
                  {s.n}
                </div>
                <div
                  style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(180,195,255,0.5)', letterSpacing: '0.12em', marginTop: 8, textTransform: 'uppercase' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-16 pt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <p
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(18px, 3vw, 28px)', color: 'rgba(200,210,255,0.6)', letterSpacing: '-0.03em', lineHeight: 1.2, maxWidth: 500 }}
            >
              "Turning global dreams into visas, one student at a time."
            </p>
            <Link
              href="/success-stories"
              className="shrink-0 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: '#c9910d', color: '#fff', fontFamily: 'var(--font-display)' }}
            >
              Read Success Stories →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ COUNTRIES ══════════════ */}
      <section className="py-20 sm:py-28" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 10 }}>
                DESTINATIONS
              </p>
              <h2
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 5vw, 52px)', color: '#0a2461', letterSpacing: '-0.04em', lineHeight: 1 }}
              >
                We place students<br />across 10+ countries.
              </h2>
            </div>
            <Link
              href="/countries"
              className="link-arrow text-sm font-medium shrink-0 self-start sm:self-end"
              style={{ color: '#0a2461', fontFamily: 'var(--font-body)' }}
            >
              All countries
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {countries.map((c, i) => (
              <Link
                key={c.name}
                href={c.href}
                className="group flex flex-col items-center gap-3 py-6 px-4 rounded-2xl border transition-all hover:shadow-md hover:-translate-y-1"
                style={{
                  borderColor: i === 0 ? 'rgba(201,145,13,0.3)' : 'rgba(10,36,97,0.08)',
                  background: i === 0 ? 'rgba(201,145,13,0.04)' : '#fafafa',
                }}
              >
                <span style={{ fontSize: 32, lineHeight: 1 }}>{c.flag}</span>
                <span
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12, color: '#0a2461', textAlign: 'center', letterSpacing: '-0.01em' }}
                >
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ UPCOMING BATCHES ══════════════ */}
      <section className="py-20 sm:py-28" style={{ background: '#f5f0e8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 10 }}>
                ENROLL NOW
              </p>
              <h2
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 5vw, 52px)', color: '#0a2461', letterSpacing: '-0.04em', lineHeight: 1 }}
              >
                Upcoming batches.
                <br />
                <span style={{ color: '#6b7280', fontWeight: 400, fontSize: '0.6em' }}>Limited seats — register early.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="link-arrow text-sm font-medium shrink-0 self-start sm:self-end"
              style={{ color: '#0a2461', fontFamily: 'var(--font-body)' }}
            >
              Get schedule
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {batches.map((b) => (
              <div
                key={b.name}
                className="rounded-2xl p-6 flex flex-col justify-between"
                style={{ background: '#fff', border: '1px solid rgba(10,36,97,0.07)' }}
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <span
                      className="px-2.5 py-1 rounded-md text-xs font-semibold"
                      style={{ background: '#eef2ff', color: '#0a2461', fontFamily: 'var(--font-body)' }}
                    >
                      {b.tag}
                    </span>
                    <span style={{ fontSize: 10, color: '#9ca3af', fontFamily: 'var(--font-body)' }}>
                      Starts {b.date}
                    </span>
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#0a2461', letterSpacing: '-0.02em', marginBottom: 4 }}
                  >
                    {b.name}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#9ca3af' }}>{b.time}</p>
                </div>

                {/* Seat fill bar */}
                <div className="mt-5">
                  <div className="flex justify-between mb-1.5">
                    <span style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'var(--font-body)' }}>Seats filled</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: b.fill >= 80 ? '#ef4444' : '#0a2461', fontFamily: 'var(--font-body)' }}>
                      {b.fill}%
                    </span>
                  </div>
                  <div className="rounded-full h-1.5" style={{ background: '#eef2ff' }}>
                    <div
                      className="h-1.5 rounded-full transition-all"
                      style={{ width: `${b.fill}%`, background: b.fill >= 80 ? '#ef4444' : '#c9910d' }}
                    />
                  </div>
                  <Link
                    href="/contact"
                    className="block text-center mt-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110"
                    style={{ background: '#0a2461', fontFamily: 'var(--font-display)' }}
                  >
                    Join Batch
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section className="py-20 sm:py-28 relative overflow-hidden" style={{ background: '#060f2e' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(14,47,110,0.5) 0%, transparent 60%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>
            RESULTS
          </p>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="relative p-8 rounded-2xl"
                style={{
                  background: i === 0 ? 'rgba(201,145,13,0.08)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${i === 0 ? 'rgba(201,145,13,0.2)' : 'rgba(255,255,255,0.06)'}`,
                }}
              >
                {/* Quote mark */}
                <div
                  className="absolute top-5 right-6"
                  style={{ fontFamily: 'Georgia, serif', fontSize: 72, color: i === 0 ? 'rgba(201,145,13,0.25)' : 'rgba(255,255,255,0.06)', lineHeight: 1 }}
                >
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <svg key={si} className="w-4 h-4" fill="#c9910d" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(200,215,255,0.8)', lineHeight: 1.75, marginBottom: 24 }}>
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0"
                    style={{ background: i === 0 ? '#c9910d' : 'rgba(255,255,255,0.1)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14 }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: '#fff' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#c9910d', marginTop: 1 }}>{t.detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/success-stories"
              className="link-arrow text-sm font-medium"
              style={{ color: 'rgba(200,210,255,0.6)', fontFamily: 'var(--font-body)' }}
            >
              See all success stories
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA FORM ══════════════ */}
      <section className="py-20 sm:py-28" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl overflow-hidden grid lg:grid-cols-[1fr_420px]"
            style={{ background: '#060f2e' }}
          >
            {/* Left */}
            <div className="p-10 sm:p-16 flex flex-col justify-center">
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>
                FREE CONSULTATION
              </p>
              <h2
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 20 }}
              >
                Not sure<br />where to start?
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(180,195,255,0.65)', lineHeight: 1.7, marginBottom: 28, maxWidth: 380 }}>
                Get a free profile evaluation and counselling session. Our certified consultants will map the right path for your goals.
              </p>
              <ul className="space-y-3">
                {['Free — no credit card needed', '24-hour response guaranteed', 'Certified career counselors'].map((item) => (
                  <li key={item} className="flex items-center gap-3" style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(180,195,255,0.65)' }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(201,145,13,0.2)' }}>
                      <svg className="w-3 h-3" fill="#c9910d" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Form */}
            <div
              className="p-8 sm:p-10 flex flex-col justify-center"
              style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
            >
              <form className="space-y-3">
                <input className="igi-input" style={{ color: '#fff' }} type="text" placeholder="Full Name" />
                <input className="igi-input" style={{ color: '#fff' }} type="tel" placeholder="Phone Number" />
                <input className="igi-input" style={{ color: '#fff' }} type="email" placeholder="Email (optional)" />
                <select
                  className="igi-input"
                  style={{ color: 'rgba(255,255,255,0.6)', background: 'transparent' }}
                >
                  <option value="" style={{ background: '#060f2e' }}>Select Service</option>
                  <option style={{ background: '#060f2e' }}>IELTS Coaching</option>
                  <option style={{ background: '#060f2e' }}>PTE Coaching</option>
                  <option style={{ background: '#060f2e' }}>Visa Consultancy</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110 mt-2"
                  style={{ background: '#c9910d', fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}
                >
                  Submit Request →
                </button>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'rgba(180,195,255,0.3)', textAlign: 'center', paddingTop: 4 }}>
                  No spam. We&apos;ll only contact you about your request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
