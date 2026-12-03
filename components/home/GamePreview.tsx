import type { GameType } from '@/lib/schema/common';

const illustrationPosition: Partial<Record<GameType, string>> = {
  sudoku: '0% 0%',
  rebus: '50% 0%',
  careu: '50% 0%',
  integrame: '50% 0%',
  'cuvinte-ascunse': '100% 0%',
  nonograma: '0% 100%',
  'provocare-rapida': '50% 100%',
};

/** A decorative square from the shared image atlas. */
export function GamePreview({ type }: { type: GameType }) {
  return (
    <div
      className="h-full w-full rounded-xl bg-surface-2"
      style={{
        backgroundImage: "url('/game-illustrations.webp')",
        backgroundSize: '300% 200%',
        backgroundPosition: illustrationPosition[type] ?? '100% 100%',
      }}
      aria-hidden="true"
    />
  );
}
