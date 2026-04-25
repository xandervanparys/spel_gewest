export type Chiro = {
  id: string;
  name: string;
  image_url: string | null;
  created_at: string;
};

export type ChiroScore = Chiro & {
  total_points: number;
  award_count: number;
};

export type Award = {
  id: string;
  chiro_id: string;
  task: string;
  points: number;
  note: string | null;
  created_at: string;
};

export type AwardWithChiro = Award & {
  chiro: Pick<Chiro, "id" | "name" | "image_url">;
};
