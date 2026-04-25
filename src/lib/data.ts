import "server-only";
import { getSupabasePublic } from "@/lib/supabase/public";
import type { AwardWithChiro, Chiro, ChiroScore } from "@/lib/types";

export async function getLeaderboard(): Promise<ChiroScore[]> {
  const { data, error } = await getSupabasePublic()
    .from("chiro_scores")
    .select("*")
    .order("total_points", { ascending: false })
    .order("name", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ChiroScore[];
}

export async function getRecentAwards(
  limit: number,
): Promise<AwardWithChiro[]> {
  const { data, error } = await getSupabasePublic()
    .from("awards")
    .select("id, chiro_id, task, points, note, created_at, chiro:chiros(id, name, image_url)")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as unknown as AwardWithChiro[];
}

export async function getChiros(): Promise<Chiro[]> {
  const { data, error } = await getSupabasePublic()
    .from("chiros")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Chiro[];
}

export async function getTaskNames(): Promise<string[]> {
  const { data, error } = await getSupabasePublic()
    .from("awards")
    .select("task")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  const seen = new Set<string>();
  const out: string[] = [];
  for (const row of data ?? []) {
    const t = (row as { task: string }).task.trim();
    if (!t || seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    out.push(t);
  }
  return out;
}
