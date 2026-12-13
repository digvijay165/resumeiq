export type Tone = "good" | "ok" | "low";

export function scoreTone(score: number): Tone {
  if (score >= 75) return "good";
  if (score >= 50) return "ok";
  return "low";
}

/** A plain-language verdict for a resume score, shown at the top of a report. */
export function scoreVerdict(score: number): { title: string; text: string } {
  const tone = scoreTone(score);
  if (tone === "good") return { title: "Your resume is in good shape.", text: "It covers what most employers look for. Fix the few points below to make it even stronger." };
  if (tone === "ok") return { title: "A good start. A few fixes will help.", text: "Your resume has the basics. Work through the points below, starting with the ones marked Important." };
  return { title: "Your resume needs some work.", text: "Don't worry, this is common. Follow the points below one by one, then check your resume again." };
}
