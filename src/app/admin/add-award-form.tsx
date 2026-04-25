"use client";

import { useEffect, useRef } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { addAwardAction, type AwardFormState } from "@/app/actions/awards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Chiro } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      className="rounded-full bg-foefel-red text-white hover:bg-foefel-red-dark"
      disabled={pending}
    >
      {pending ? "Bezig..." : "Punten toekennen"}
    </Button>
  );
}

type Props = {
  chiros: Chiro[];
  taskSuggestions: string[];
};

export function AddAwardForm({ chiros, taskSuggestions }: Props) {
  const [state, formAction] = useActionState<AwardFormState, FormData>(
    addAwardAction,
    {},
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      toast.success("Punten toegekend");
      formRef.current?.reset();
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="chiro_id">Chiro</Label>
        <Select name="chiro_id" required>
          <SelectTrigger id="chiro_id" className="w-full">
            <SelectValue placeholder="Kies een chiro">
              {(value) =>
                chiros.find((c) => c.id === value)?.name ?? "Kies een chiro"
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {chiros.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task">Taak</Label>
        <Input
          id="task"
          name="task"
          list="task-suggestions"
          placeholder="Bijv. Een bak gedronken"
          required
          autoComplete="off"
        />
        <datalist id="task-suggestions">
          {taskSuggestions.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="points">Punten</Label>
          <Input
            id="points"
            name="points"
            type="number"
            step={1}
            defaultValue={1}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="note">Notitie (optioneel)</Label>
          <Input id="note" name="note" placeholder="bv. extra creatief" />
        </div>
      </div>

      <SubmitButton />
    </form>
  );
}
