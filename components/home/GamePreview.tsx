import type { GameType } from '@/lib/schema/common';

const atlases = {
  daily: { url: '/game-illustrations.webp', size: '300% 200%' },
  catalogue: { url: '/game-illustrations-catalogue.webp', size: '300% 300%' },
} as const;

const illustrations: Record<GameType, readonly [keyof typeof atlases, string]> = {
  sudoku: ['daily', '0% 0%'],
  rebus: ['daily', '50% 0%'],
  'cuvinte-ascunse': ['daily', '100% 0%'],
  nonograma: ['daily', '0% 100%'],
  'provocare-rapida': ['daily', '50% 100%'],
  integrame: ['catalogue', '0% 0%'],
  kakuro: ['catalogue', '50% 0%'],
  anagrame: ['catalogue', '100% 0%'],
  labirint: ['catalogue', '0% 50%'],
  careu: ['catalogue', '50% 50%'],
  'secvente-logice': ['catalogue', '100% 50%'],
  'cuvant-misterios': ['catalogue', '0% 100%'],
};

/** A decorative square from one of the shared image atlases. */
export function GamePreview({ type }: { type: GameType }) {
  const [atlasName, position] = illustrations[type];
  const atlas = atlases[atlasName];

  return (
    <span
      className="block h-full w-full rounded-lg bg-surface-2 bg-no-repeat"
      style={{
        backgroundImage: `url('${atlas.url}')`,
        backgroundSize: atlas.size,
        backgroundPosition: position,
      }}
      aria-hidden="true"
    />
  );
}
