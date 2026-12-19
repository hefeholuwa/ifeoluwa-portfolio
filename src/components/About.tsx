import { Reveal } from './Reveal';

const PRINCIPLES = [
  {
    num: '01',
    title: 'End-to-End Architecture',
    detail:
      'Relational schemas, migrations, APIs, responsive React/Next.js interfaces, SEO sitemaps, and payment webhooks—owned from first commit to production.',
  },
  {
    num: '02',
    title: 'AI-Native & MCP Protocol Engineering',
    detail:
      'Working AI-assisted to ship solo at team velocity, and implementing native Model Context Protocol (MCP) servers with OAuth 2.1, idempotency keys, and audit logs.',
  },
  {
    num: '03',
    title: 'Verification & Clarity',
    detail:
      'Automated test suites, GitHub Actions CI, API-key encryption, and clear technical communication sharpened through teaching Computer Science.',
  },
];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              01 / Practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-heading)] sm:text-4xl">
              Built for real constraints, not toy demos.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-primary)]">
              Based in Lagos, Nigeria, I build full-stack web products designed to hold up in
              production—from multi-merchant WhatsApp commerce on{' '}
              <strong className="font-semibold text-[var(--text-heading)]">Storelo</strong> to
              indexing 176,846 polling units in{' '}
              <strong className="font-semibold text-[var(--text-heading)]">NaijaVote 2027</strong>.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
              Outside product work, I teach Computer Science at secondary school level at The Truth
              Academy—keeping my mental models crisp and practical.
            </p>
          </Reveal>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-7">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 60}>
                <div className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-xs text-[var(--text-muted)] sm:col-span-2">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
