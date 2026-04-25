"use server";

import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const CHIROS_BUCKET = "chiros";
const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export type ChiroFormState = { error?: string; ok?: boolean };

async function requireAdmin() {
  if (!(await isAuthenticated())) throw new Error("Niet geautoriseerd.");
}

function extFor(type: string, fallback = "bin"): string {
  switch (type) {
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    default:
      return fallback;
  }
}

async function uploadChiroImage(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Alleen PNG, JPG, WEBP of GIF toegestaan.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Afbeelding is te groot (max 8 MB).");
  }
  const ext = extFor(file.type);
  const path = `${crypto.randomUUID()}.${ext}`;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const { error: uploadError } = await getSupabaseAdmin().storage
    .from(CHIROS_BUCKET)
    .upload(path, bytes, { contentType: file.type, upsert: false });
  if (uploadError) throw new Error(uploadError.message);
  const { data } = getSupabaseAdmin().storage.from(CHIROS_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function addChiroAction(
  _prev: ChiroFormState,
  formData: FormData,
): Promise<ChiroFormState> {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const file = formData.get("image");

  if (!name) return { error: "Geef de chiro een naam." };

  let image_url: string | null = null;
  if (file instanceof File && file.size > 0) {
    try {
      image_url = await uploadChiroImage(file);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Upload mislukt." };
    }
  }

  const { error } = await getSupabaseAdmin()
    .from("chiros")
    .insert({ name, image_url });
  if (error) {
    if (error.code === "23505") {
      return { error: "Er bestaat al een chiro met die naam." };
    }
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteChiroAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const { error } = await getSupabaseAdmin().from("chiros").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin");
}
