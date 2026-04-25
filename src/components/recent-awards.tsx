"use client";

import { useState } from "react";
import { ChiroAvatar } from "@/components/chiro-avatar";
import { Button } from "@/components/ui/button";
import { formatPoints, timeAgoNL } from "@/lib/format";
import type { AwardWithChiro } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  awards: AwardWithChiro[];
  initialVisible?: number;
};

export function RecentAwards({ awards, initialVisible = 5 }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (awards.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-foefel-red/30 bg-foefel-cream/60 p-8 text-center">
        <p className="font-display text-lg text-foefel-red">
          Nog geen punten toegekend.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          De eerste taak laat niet lang op zich wachten.
        </p>
      </div>
    );
  }

  const visible = expanded ? awards : awards.slice(0, initialVisible);
  const canExpand = awards.length > initialVisible;

  return (
    <div>
      <ul className="space-y-2">
        {visible.map((a) => {
          const positive = a.points >= 0;
          return (
            <li
              key={a.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-2xl border border-foefel-red/10 bg-card p-2.5 transition hover:bg-foefel-cream/40 sm:gap-3 sm:p-3"
            >
              <ChiroAvatar
                name={a.chiro.name}
                imageUrl={a.chiro.image_url}
                size={36}
                className="sm:hidden"
              />
              <ChiroAvatar
                name={a.chiro.name}
                imageUrl={a.chiro.image_url}
                size={40}
                className="hidden sm:block"
              />
              <div className="min-w-0">
                {/* Mobile: chiro and task stacked. Desktop: inline. */}
                <p className="truncate text-sm sm:hidden">
                  <span className="font-bold">{a.chiro.name}</span>
                </p>
                <p className="truncate text-xs text-foreground/80 sm:hidden">
                  {a.task}
                </p>
                <p className="hidden truncate text-sm sm:block">
                  <span className="font-bold">{a.chiro.name}</span>{" "}
                  <span className="text-muted-foreground">·</span>{" "}
                  <span>{a.task}</span>
                </p>
                <p className="truncate text-[11px] text-muted-foreground sm:text-xs">
                  {timeAgoNL(a.created_at)}
                  {a.note ? ` · ${a.note}` : ""}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 font-display text-sm font-black sm:px-3 sm:text-base",
                  positive
                    ? "bg-foefel-red text-white"
                    : "bg-muted text-foreground",
                )}
              >
                {formatPoints(a.points)}
              </span>
            </li>
          );
        })}
      </ul>

      {canExpand && (
        <div className="mt-4 text-center">
          <Button
            variant="outline"
            className="rounded-full border-foefel-red/30 text-foefel-red hover:bg-foefel-red hover:text-white"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded
              ? "Toon minder"
              : `Toon alle ${awards.length} prestaties`}
          </Button>
        </div>
      )}
    </div>
  );
}
