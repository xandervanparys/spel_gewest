import { ChiroAvatar } from "@/components/chiro-avatar";
import type { ChiroScore } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  rows: ChiroScore[];
};

const RANK_TONE: Record<number, string> = {
  1: "from-foefel-red to-foefel-red-dark text-white",
  2: "from-foefel-red/85 to-foefel-red-dark/80 text-white",
  3: "from-foefel-red/70 to-foefel-red-dark/65 text-white",
};

export function Leaderboard({ rows }: Props) {
  if (rows.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-foefel-red/30 bg-foefel-cream/60 p-10 text-center">
        <p className="font-display text-xl text-foefel-red">
          Nog geen chiros toegevoegd.
        </p>
        <p className="mt-2 text-muted-foreground">
          De admins kunnen chiros toevoegen via het beheerderspaneel.
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-3">
      {rows.map((row, idx) => {
        const rank = idx + 1;
        const tone = RANK_TONE[rank];
        return (
          <li
            key={row.id}
            className={cn(
              "group relative grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-2xl border border-foefel-red/15 bg-card px-2.5 py-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:rounded-3xl sm:border-2 sm:px-6 sm:py-4",
              rank === 1 && "border-foefel-red/40",
            )}
          >
            <div
              className={cn(
                "grid h-9 w-9 place-items-center rounded-lg font-display text-base font-black shadow-sm sm:h-16 sm:w-16 sm:rounded-2xl sm:text-3xl",
                tone
                  ? `bg-gradient-to-br ${tone}`
                  : "bg-foefel-cream text-foefel-red",
              )}
            >
              {rank}
            </div>
            <ChiroAvatar
              name={row.name}
              imageUrl={row.image_url}
              size={56}
              className="hidden sm:block"
            />
            <ChiroAvatar
              name={row.name}
              imageUrl={row.image_url}
              size={36}
              className="sm:hidden"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-foreground sm:text-xl">
                {row.name}
              </p>
              <p className="truncate text-[10px] text-muted-foreground sm:text-sm">
                {row.award_count}{" "}
                {row.award_count === 1 ? "taak" : "taken"} voltooid
              </p>
            </div>
            <div className="text-right">
              <div className="font-display text-lg font-black leading-none text-foefel-red sm:text-4xl">
                {row.total_points}
              </div>
              <div className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-widest text-muted-foreground sm:mt-1 sm:block sm:text-xs">
                punten
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
