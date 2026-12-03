import Link from 'next/link';
import type { GameType } from '@/lib/schema/common';
import { GAME_META } from '@/lib/schema/common';
import { GAME_SLUG } from '@/lib/ui/nav';
import { GamePreview } from './GamePreview';

export function SmallGameTile({ type, label, href }: { type: GameType; label?: string; href?: string }) {
  const meta = GAME_META[type];
  return (
    <Link
      href={href ?? `/${GAME_SLUG[type]}`}
      className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface p-4 text-center transition-colors hover:bg-surface-2"
    >
      <span className="h-16 w-16 shrink-0">
        <GamePreview type={type} />
      </span>
      <span className="text-sm font-semibold">{label ?? meta.label}</span>
    </Link>
  );
}
