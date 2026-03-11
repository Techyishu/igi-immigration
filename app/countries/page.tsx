import Link from 'next/link';

const countries = [
  {
    flag: '🇨🇦',
    name: 'Canada',
    tagline: 'Top PR destination',
    desc: 'The #1 choice for Indian immigrants. Express Entry, PNP, and multiple study visa pathways with generous post-study work rights.',
    visas: ['Express Entry PR', 'Provincial Nominee', 'Student Visa (SDS)', 'Work Permit'],
    req: 'IELTS 6.0+ (study) · 6.5+ (PR)',
    time: '2–6 months',
    popular: true,
  },
  {
    flag: '🇦🇺',
    name: 'Australia',
    tagline: 'Skilled migration leader',
    desc: 'World-ranked universities and a strong SkillSelect framework make Australia ideal for both students and skilled workers.',
    visas: ['Student Visa (500)', 'Skilled Independent (189)', 'Skilled Nominated (190)', 'Temporary Skill Shortage'],
    req: 'IELTS 6.0+ / PTE 50+',
    time: '3–8 months',
    popular: true,
  },
  {
    flag: '🇬🇧',
    name: 'United Kingdom',
    tagline: 'World-class universities',
    desc: 'Prestige universities and a 2-year Graduate Route visa make the UK highly attractive for students planning a global career.',
    visas: ['Student Visa', 'Graduate Route', 'Skilled Worker', 'Global Talent'],
    req: 'IELTS 5.5–6.5',
    time: '3–8 weeks',
    popular: true,
  },
  {
    flag: '🇺🇸',
    name: 'USA',
    tagline: "World's largest economy",
    desc: 'Unmatched academic institutions and research opportunities. F-1 student visa with OPT extension for work experience.',
    visas: ['F-1 Student Visa', 'H-1B Work Visa', 'O-1 Talent Visa', 'B-2 Tourist'],
    req: 'IELTS / TOEFL required',
    time: '2–4 months',
    popular: false,
  },
  {
    flag: '🇩🇪',
    name: 'Germany',
    tagline: 'Free education + EU Blue Card',
    desc: 'Tuition-free public universities and a booming tech job market. The Job Seeker Visa lets you arrive and find work on the ground.',
    visas: ['Student Visa', 'Job Seeker Visa', 'Skilled Worker', 'EU Blue Card'],
    req: 'German/English proficiency + APS',
    time: '6–12 weeks',
    popular: false,
  },
  {
    flag: '🇳🇿',
    name: 'New Zealand',
    tagline: 'Safe, scenic, and skilled',
    desc: 'Quality of life rankings consistently in the top 5 globally. Skilled Migrant Category offers a clear path to permanent residency.',
    visas: ['Student Visa', 'Skilled Migrant', 'Work to Residence', 'Working Holiday'],
    req: 'IELTS 5.5–6.5',
    time: '4–8 weeks',
    popular: false,
  },
];

export default function CountriesPage() {
  const popular = countries.filter((c) => c.popular);
  const others = countries.filter((c) => !c.popular);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative py-20 sm:py-32 overflow-hidden" style={{ background: '#060f2e' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 80% at 70% 40%, rgba(14,47,110,0.7) 0%, transparent 65%)' }} />
        {/* Big ghost text */}
        <div className="absolute right-0 bottom-0 pointer-events-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(80px, 20vw, 280px)', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.04)', lineHeight: 1, letterSpacing: '-0.06em', userSelect: 'none' }}>
          WORLD
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 16 }}>DESTINATIONS</p>
          <h1
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px, 6vw, 80px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 20 }}
          >
            10+ countries.<br /><span style={{ color: '#c9910d' }}>One team.</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(180,195,255,0.6)', maxWidth: 480, lineHeight: 1.7 }}>
            We specialize in immigration to the world's most sought-after destinations. Find yours below.
          </p>
        </div>
      </section>

      {/* ── Popular countries ── */}
      <section className="py-16 sm:py-24" style={{ background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 10 }}>MOST POPULAR</p>
          <h2
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(24px, 4vw, 44px)', color: '#0a2461', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 32 }}
          >
            Where most of our students go.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {popular.map((c) => (
              <CountryCard key={c.name} c={c} featured />
            ))}
          </div>
        </div>
      </section>

      {/* ── Other countries ── */}
      <section className="py-12 sm:py-20" style={{ background: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#c9910d', marginBottom: 10 }}>ALSO AVAILABLE</p>
          <h2
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 36px)', color: '#0a2461', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 28 }}
          >
            More destinations.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map((c) => (
              <CountryCard key={c.name} c={c} featured={false} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-24" style={{ background: '#060f2e' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2
            style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(26px, 4vw, 48px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 16 }}
          >
            Not sure which country suits you best?
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(180,195,255,0.6)', marginBottom: 28, lineHeight: 1.7 }}>
            Our certified counselors will evaluate your profile, budget, and goals — then recommend the right destination with a clear roadmap.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:brightness-110"
            style={{ background: '#c9910d', fontFamily: 'var(--font-display)' }}
          >
            Get Free Profile Evaluation →
          </Link>
        </div>
      </section>
    </>
  );
}

function CountryCard({ c, featured }: { c: (typeof countries)[0]; featured: boolean }) {
  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{ border: `1px solid ${featured ? 'rgba(10,36,97,0.12)' : 'rgba(10,36,97,0.07)'}`, background: '#fff' }}
    >
      {/* Card header */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ background: featured ? '#060f2e' : '#f9f8ff' }}
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 28, lineHeight: 1 }}>{c.flag}</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: featured ? '#fff' : '#0a2461', letterSpacing: '-0.02em' }}>
              {c.name}
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: featured ? '#c9910d' : '#9ca3af', marginTop: 1 }}>
              {c.tagline}
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: featured ? 'rgba(180,195,255,0.5)' : '#9ca3af', marginBottom: 2 }}>Processing</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: featured ? '#c9910d' : '#0a2461' }}>{c.time}</div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#6b7280', lineHeight: 1.7, marginBottom: 16 }}>
          {c.desc}
        </p>

        <div className="mb-4">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#9ca3af', marginBottom: 8 }}>VISA TYPES</p>
          <div className="flex flex-wrap gap-1.5">
            {c.visas.map((v) => (
              <span
                key={v}
                style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#0a2461', background: '#eef2ff', padding: '3px 8px', borderRadius: 6 }}
              >
                {v}
              </span>
            ))}
          </div>
        </div>

        <div
          className="mt-auto py-3 px-4 rounded-xl flex items-center gap-2"
          style={{ background: '#f9f8ff', border: '1px solid rgba(10,36,97,0.07)' }}
        >
          <span style={{ fontSize: 12 }}>📋</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#6b7280' }}>{c.req}</span>
        </div>

        <Link
          href="/contact"
          className="block text-center mt-3 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110"
          style={{ background: '#0a2461', fontFamily: 'var(--font-display)' }}
        >
          Apply for {c.name} →
        </Link>
      </div>
    </div>
  );
}
