"use client";

import { useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { addChiroAction, type ChiroFormState } from "@/app/actions/chiros";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      className="rounded-full bg-foefel-red text-white hover:bg-foefel-red-dark"
      disabled={pending}
    >
      {pending ? "Bezig..." : "Toevoegen"}
    </Button>
  );
}

export function AddChiroForm() {
  const [state, formAction] = useActionState<ChiroFormState, FormData>(
    addChiroAction,
    {},
  );
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    if (state.ok) {
      toast.success("Chiro toegevoegd");
      formRef.current?.reset();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreview(null);
      setFileName(null);
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="chiro-name">Naam</Label>
        <Input
          id="chiro-name"
          name="name"
          placeholder="Bijv. Chiro Sint-Jan"
          required
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="chiro-image">Foto</Label>
        <div className="flex h-10 items-center gap-3 rounded-lg border border-input bg-transparent pr-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "m-0.5 cursor-pointer rounded-md bg-foefel-red px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-foefel-red-dark",
            )}
          >
            Kies bestand
          </button>
          <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
            {fileName ?? "Geen bestand gekozen"}
          </span>
          <Input
            id="chiro-image"
            ref={fileInputRef}
            name="image"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setPreview(f ? URL.createObjectURL(f) : null);
              setFileName(f?.name ?? null);
            }}
          />
        </div>
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="preview"
            className="mt-2 h-20 w-20 rounded-full object-cover ring-2 ring-foefel-red/30"
          />
        )}
      </div>
      <SubmitButton />
    </form>
  );
}
