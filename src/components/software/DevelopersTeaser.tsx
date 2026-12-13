import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';
import { BRAND_DATA, SOFTWARE_PROJECTS } from '@/data/portfolioData';
import { SW_ROUTES } from '@/lib/routes';

const STACK = ['Go', 'TypeScript', 'Next.js', 'PostgreSQL', 'Flutter', 'Docker', 'Cloudflare Workers'];

/**
 * A dark band on the business page that points developers and technical partners
 * to their own page, so business owners don't have to read about the stack.
 */
export default function DevelopersTeaser() {
  const systems = SOFTWARE_PROJECTS.filter((p) => p.groups.includes('Real World Systems')).length;

  return (
    <section className="theme-dev theme-section py-20 md:py-24" aria-labelledby="dev-teaser-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="sw-eyebrow mb-3 font-mono normal-case tracking-normal">~/great-light-group $ for developers</p>
          <h2 id="dev-teaser-title" className="sw-h2 mb-4">
            Under the hood: typed code, careful money flows, fast pages.
          </h2>
          <p className="text-glg-text-secondary leading-relaxed mb-6 max-w-xl">
            Looking at us as a technical partner, or checking how a site is built before you hire us? The developer
            page has our stack, how we build and {systems} systems with their architecture and code links.
          </p>
          <ul className="flex flex-wrap gap-2 mb-8" aria-label="Main stack">
            {STACK.map((t) => (
              <li key={t} className="font-mono text-xs px-2.5 py-1 rounded-md border border-glg-line/10 text-glg-text-secondary">
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={SW_ROUTES.developers} className="sw-btn sw-btn-primary">
              Open the developer page
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
            <a href={BRAND_DATA.github} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-ghost">
              <Github className="w-4 h-4" aria-hidden />
              GitHub
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="sw-code overflow-x-auto p-5 text-glg-text-secondary" role="img" aria-label="Simplified example of a database transaction in Go">
            <div className="flex items-center gap-1.5 mb-4" aria-hidden>
              <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
              <span className="ml-2 text-[11px] text-glg-text-muted">deposit.go (simplified)</span>
            </div>
            <pre className="whitespace-pre">
              <code>
                <span className="text-glg-text-muted">{'// A booking deposit is saved only if every step succeeds.\n'}</span>
                <span className="text-glg-emerald">func</span>
                {' RecordDeposit(ctx context.Context, db *sql.DB, d Deposit) error {\n'}
                {'  tx, err := db.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelSerializable})\n'}
                {'  if err != nil { '}
                <span className="text-glg-emerald">return</span>
                {' err }\n'}
                {'  '}
                <span className="text-glg-emerald">defer</span>
                {' tx.Rollback()\n\n'}
                {'  if err := ledger.Post(tx, d.Customer, d.Business, d.Amount); err != nil {\n'}
                {'    '}
                <span className="text-glg-emerald">return</span>
                {' fmt.Errorf('}
                <span className="text-glg-gold">&quot;post deposit: %w&quot;</span>
                {', err)\n  }\n  '}
                <span className="text-glg-emerald">return</span>
                {' tx.Commit()\n}'}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
