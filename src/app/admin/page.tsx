import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { AddAwardForm } from "@/app/admin/add-award-form";
import { AddChiroForm } from "@/app/admin/add-chiro-form";
import { ChirosList } from "@/app/admin/chiros-list";
import { RecentAwardsAdmin } from "@/app/admin/recent-awards-admin";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getChiros, getRecentAwards, getTaskNames } from "@/lib/data";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminPage() {
  const [chiros, awards, taskNames] = await Promise.all([
    getChiros(),
    getRecentAwards(200),
    getTaskNames(),
  ]);

  return (
    <main className="flex-1 bg-foefel-cream/30">
      <header className="border-b border-foefel-red/15 bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:py-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image
              src="/foefel-logo.png"
              alt="Gewest Foefel"
              width={44}
              height={44}
              className="h-9 w-9 shrink-0 sm:h-11 sm:w-11"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-black leading-none sm:text-lg">
                Beheerderspaneel
              </p>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Gewest Foefel scoreboard
              </p>
            </div>
          </Link>
          <form action={logoutAction}>
            <Button
              type="submit"
              variant="outline"
              size="sm"
              className="shrink-0 rounded-full border-foefel-red/30 text-foefel-red hover:bg-foefel-red hover:text-white"
            >
              Uitloggen
            </Button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:space-y-8 sm:py-8">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <Card className="border-2 border-foefel-red/15">
            <CardHeader>
              <CardTitle className="font-display text-xl">
                Punten toekennen
              </CardTitle>
            </CardHeader>
            <CardContent>
              {chiros.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Voeg eerst een chiro toe.
                </p>
              ) : (
                <AddAwardForm chiros={chiros} taskSuggestions={taskNames} />
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-foefel-red/15">
            <CardHeader>
              <CardTitle className="font-display text-xl">
                Chiro toevoegen
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AddChiroForm />
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 border-foefel-red/15">
          <CardHeader>
            <CardTitle className="font-display text-xl">
              Recente prestaties
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RecentAwardsAdmin awards={awards} chiros={chiros} />
          </CardContent>
        </Card>

        <Card className="border-2 border-foefel-red/15">
          <CardHeader>
            <CardTitle className="font-display text-xl">Chiros</CardTitle>
          </CardHeader>
          <CardContent>
            <ChirosList chiros={chiros} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
