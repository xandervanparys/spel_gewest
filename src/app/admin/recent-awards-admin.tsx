"use client";

import { Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { deleteAwardAction } from "@/app/actions/awards";
import { ChiroAvatar } from "@/components/chiro-avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPoints, timeAgoNL } from "@/lib/format";
import type { AwardWithChiro, Chiro } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL = "__all__";

type Props = {
  awards: AwardWithChiro[];
  chiros: Chiro[];
};

export function RecentAwardsAdmin({ awards, chiros }: Props) {
  const [filter, setFilter] = useState<string>(ALL);

  const filtered = useMemo(
    () =>
      filter === ALL ? awards : awards.filter((a) => a.chiro.id === filter),
    [awards, filter],
  );

  const filterLabel =
    filter === ALL
      ? "Alle chiros"
      : (chiros.find((c) => c.id === filter)?.name ?? "Alle chiros");

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Filter:
        </span>
        <Select value={filter} onValueChange={(v) => setFilter(v ?? ALL)}>
          <SelectTrigger className="w-full sm:w-[240px]">
            <SelectValue>{() => filterLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectItem value={ALL}>Alle chiros</SelectItem>
            {chiros.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {filter !== ALL && (
          <span className="text-xs text-muted-foreground">
            {filtered.length}{" "}
            {filtered.length === 1 ? "prestatie" : "prestaties"}
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {filter === ALL
            ? "Nog geen prestaties toegekend."
            : "Geen prestaties voor deze chiro."}
        </p>
      ) : (
        <ul className="divide-y divide-foefel-red/10">
          {filtered.map((a) => {
            const positive = a.points >= 0;
            return (
              <li
                key={a.id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2.5 py-3 sm:gap-3"
              >
                <ChiroAvatar
                  name={a.chiro.name}
                  imageUrl={a.chiro.image_url}
                  size={36}
                />
                <div className="min-w-0">
                  {/* Mobile: chiro and task stacked. Desktop: inline. */}
                  <p className="truncate text-sm font-bold sm:hidden">
                    {a.chiro.name}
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
                    "shrink-0 rounded-full px-3 py-1 font-display text-sm font-black",
                    positive
                      ? "bg-foefel-red text-white"
                      : "bg-muted text-foreground",
                  )}
                >
                  {formatPoints(a.points)}
                </span>
                <form
                  action={async (fd) => {
                    if (!confirm("Deze prestatie verwijderen?")) return;
                    await deleteAwardAction(fd);
                  }}
                >
                  <input type="hidden" name="id" value={a.id} />
                  <Button
                    type="submit"
                    size="icon"
                    variant="ghost"
                    aria-label="Verwijder"
                    className="size-8 shrink-0 text-muted-foreground hover:bg-foefel-red/10 hover:text-foefel-red"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
