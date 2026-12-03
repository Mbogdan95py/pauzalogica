import Image from 'next/image';
import Link from 'next/link';
import { formatRomanianDate, todayInTz } from '@/lib/date';
import { contentConfig } from '@/lib/config';
import { resolveDateOnOrBefore, readPackage } from '@/lib/storage/content';
import { gameOfType } from '@/lib/storage/queries';
import { CORE_HOME_GAME_TYPES, GAME_META } from '@/lib/schema/common';
import type { Game } from '@/lib/schema/games';
import { AdLeaderboard, AdMobileBanner } from '@/components/ads/Ads';
import { HomeGameCard } from '@/components/home/HomeGameCard';
import { SmallGameTile } from '@/components/home/SmallGameTile';
import { HomeSidebar } from '@/components/home/Sidebar';
import { ContinuePlaying } from '@/components/home/ContinuePlaying';
import { CalendarIcon, ControllerIcon } from '@/components/Icons';

const CORE_TITLES: Partial<Record<string, string>> = {
  sudoku: 'Sudoku zilnic',
  rebus: 'Rebus zilnic',
  'cuvinte-ascunse': 'Cuvinte ascunse',
  nonograma: 'Nonograma zilei',
  'provocare-rapida': 'Provocarea rapidă',
};

export default function HomePage() {
  const today = todayInTz(contentConfig.timezone);
  const date = resolveDateOnOrBefore(today);
  const pkg = date ? readPackage(date) : null;

  if (!pkg || !date) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-bold">Conținutul se pregătește</h1>
        <p className="mt-2 text-muted">Poți consulta între timp catalogul de jocuri.</p>
        <Link href="/jocuri" className="btn-brand mt-4">Toate jocurile</Link>
      </div>
    );
  }

  // Core cards: the day's games in the canonical home order (fall back to any
  // crossword-family game if a rebus was swapped for a backup that day).
  const coreCards: Array<{ game: Game; title: string }> = [];
  for (const type of CORE_HOME_GAME_TYPES) {
    let game = gameOfType(pkg, type);
    if (!game && type === 'rebus') game = pkg.games.find((g) => g.type === 'careu' || g.type === 'integrame');
    if (game) coreCards.push({ game, title: CORE_TITLES[game.type] ?? GAME_META[game.type].label });
  }

  // The sixth (rotating) game powers the recommendation card.
  const rotating = pkg.games.find(
    (g) => !CORE_HOME_GAME_TYPES.includes(g.type) && !['careu'].includes(g.type),
  );

  const otherTiles = [
    { type: 'integrame' as const, label: 'Integrame' },
    { type: 'kakuro' as const, label: 'Kakuro' },
    { type: 'anagrame' as const, label: 'Anagrame' },
    { type: 'labirint' as const, label: 'Labirint' },
    { type: 'rebus' as const, label: 'Careu clasic' },
  ];

  return (
    <div className="container-page py-6">
      <AdMobileBanner className="mb-4" />
      <AdLeaderboard className="mb-6 hidden sm:block" />

      <header className="mb-6 rounded-2xl border border-brand/30 bg-brand-soft/40 px-5 py-5 sm:mb-8 sm:px-7 sm:py-7">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">Jocuri de logică și cuvinte</h1>
        <p className="mt-2 max-w-[48ch] text-muted">
          Ia o pauză cu un Sudoku, un rebus sau alte jocuri în limba română. Joacă gratuit, fără cont.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a href="#editia" className="btn-brand">Alege un joc</a>
          <Link href="/arhiva" className="btn-ghost">Vezi arhiva</Link>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <ContinuePlaying />

          <section id="editia" className="scroll-mt-24" aria-labelledby="edition-heading">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 shrink-0 text-brand" />
              <h2 id="edition-heading" className="text-xl font-bold sm:text-2xl">
                Ediția din <time dateTime={date}>{formatRomanianDate(date)}</time>
              </h2>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {coreCards.map(({ game, title }) => (
                <HomeGameCard key={game.id} game={game} date={date} title={title} />
              ))}
            </div>
          </section>

          <aside aria-labelledby="transmutofile-heading" className="card mt-8 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3">
                <Image src="/transmutofile-logo.svg" alt="" width={40} height={40} className="mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-muted">Promovare</p>
                  <h2 id="transmutofile-heading" className="text-lg font-bold">TransmutoFile</h2>
                  <p className="mt-1 text-sm text-muted">
                    Convertește gratuit poze, PDF-uri și fișiere Excel. Fișierele rămân pe dispozitivul tău.
                  </p>
                </div>
              </div>
              <a href="https://transmutofile.pages.dev/ro" className="btn-ghost self-start sm:shrink-0 sm:self-auto">
                Încearcă TransmutoFile
              </a>
            </div>
          </aside>

          <section className="mt-8" aria-labelledby="other-heading">
            <div className="flex items-center gap-2">
              <ControllerIcon className="h-5 w-5 text-brand" />
              <h2 id="other-heading" className="text-lg font-bold">
                Alte jocuri pentru tine
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {otherTiles.map((t) => (
                <SmallGameTile key={t.label} type={t.type} label={t.label} />
              ))}
              <Link
                href="/jocuri"
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface p-4 text-center text-sm font-semibold text-muted transition-colors hover:bg-surface-2"
              >
                <span className="text-2xl leading-none">⋯</span>
                Mai multe
              </Link>
            </div>
          </section>
        </div>

        <HomeSidebar recommendation={rotating ? { type: rotating.type, date } : null} />
      </div>

      <AdLeaderboard className="mt-10 hidden sm:block" />
    </div>
  );
}
