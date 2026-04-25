"use server";

import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export type AwardFormState = { error?: string; ok?: boolean };

async function requireAdmin() {
  if (!(await isAuthenticated())) throw new Error("Niet geautoriseerd.");
}

export async function addAwardAction(
  _prev: AwardFormState,
  formData: FormData,
): Promise<AwardFormState> {
  await requireAdmin();

  const chiro_id = String(formData.get("chiro_id") ?? "");
  const task = String(formData.get("task") ?? "").trim();
  const pointsRaw = String(formData.get("points") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim() || null;

  if (!chiro_id) return { error: "Kies een chiro." };
  if (!task) return { error: "Geef de taak een naam." };

  const points = Number(pointsRaw);
  if (!Number.isInteger(points) || points === 0) {
    return { error: "Geef een geheel aantal punten in (mag negatief zijn)." };
  }

  const { error } = await getSupabaseAdmin()
    .from("awards")
    .insert({ chiro_id, task, points, note });
  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteAwardAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const { error } = await getSupabaseAdmin().from("awards").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin");
}
