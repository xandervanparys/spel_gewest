import Image from "next/image";
import Link from "next/link";
import { Leaderboard } from "@/components/leaderboard";
import { RecentAwards } from "@/components/recent-awards";
import { getLeaderboard, getRecentAwards } from "@/lib/data";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [rows, awards] = await Promise.all([
    getLeaderboard(),
    getRecentAwards(50),
  ]);

  const totalAwards = awards.length;
  const totalPoints = rows.reduce((sum, r) => sum + r.total_points, 0);

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-foefel-red via-foefel-red to-foefel-red-dark text-white">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-foefel-cream/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 py-10 text-center sm:gap-6 sm:py-16">
          <Image
            src="/foefel-logo.png"
            alt="Gewest Foefel"
            width={140}
            height={140}
            priority
            className="h-24 w-auto drop-shadow-xl sm:h-36"
          />
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-white/80 sm:text-sm sm:tracking-[0.4em]">
              Gewest Foefel
            </p>
            <h1 className="mt-2 font-display text-3xl font-black italic leading-tight sm:text-6xl">
              Chiro vs Chiro
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-lg">
              Volg live wie aan kop staat in onze gewestelijke uitdaging.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
            <span className="rounded-full bg-white/15 px-3 py-1 font-bold backdrop-blur sm:px-4 sm:py-1.5">
              {rows.length} chiros
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 font-bold backdrop-blur sm:px-4 sm:py-1.5">
              {totalAwards} taken
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 font-bold backdrop-blur sm:px-4 sm:py-1.5">
              {totalPoints} punten verdeeld
            </span>
          </div>
        </div>
      </section>

      {/* Leaderboard + recent awards */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-10">
          <section>
            <header className="mb-4 flex items-baseline justify-between sm:mb-5">
              <h2 className="font-display text-2xl font-black sm:text-3xl">
                Klassement
              </h2>
            </header>
            <Leaderboard rows={rows} />
          </section>

          <section>
            <header className="mb-4 flex items-baseline justify-between sm:mb-5">
              <h2 className="font-display text-2xl font-black sm:text-3xl">
                Recente prestaties
              </h2>
            </header>
            <RecentAwards awards={awards} initialVisible={5} />
          </section>
        </div>
      </div>

      <footer className="mt-auto border-t border-foefel-red/10 bg-foefel-cream/40">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>© Gewest Foefel</span>
          <Link
            href="/admin"
            className="opacity-60 transition hover:text-foefel-red hover:opacity-100"
          >
            Admin
          </Link>
        </div>
      </footer>
    </main>
  );
}
