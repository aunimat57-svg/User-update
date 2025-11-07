
export enum Topic {
  Motivasi = "motivasi",
  Bisnes = "bisnes",
  Marketing = "marketing",
  Kesihatan = "kesihatan",
  Hubungan = "hubungan",
}

export enum PostType {
  Topik = "topik",
  SoftSelling = "softselling",
}

export interface SoftSellContent {
  hook: string;
  problem: string;
  solution: string;
  cta: string;
}
