"use client";

import { Trash2 } from "lucide-react";
import { deleteChiroAction } from "@/app/actions/chiros";
import { ChiroAvatar } from "@/components/chiro-avatar";
import { Button } from "@/components/ui/button";
import type { Chiro } from "@/lib/types";

export function ChirosList({ chiros }: { chiros: Chiro[] }) {
  if (chiros.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Nog geen chiros toegevoegd.
      </p>
    );
  }

  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {chiros.map((c) => (
        <li
          key={c.id}
          className="flex items-center gap-3 rounded-2xl border border-foefel-red/15 p-3"
        >
          <ChiroAvatar name={c.name} imageUrl={c.image_url} size={44} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">{c.name}</p>
          </div>
          <form
            action={async (fd) => {
              if (
                !confirm(
                  `Chiro "${c.name}" en al haar prestaties verwijderen?`,
                )
              )
                return;
              await deleteChiroAction(fd);
            }}
          >
            <input type="hidden" name="id" value={c.id} />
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
      ))}
    </ul>
  );
}
