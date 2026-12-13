// Photos are served by Unsplash (free to use under the Unsplash License).
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMAGES = {
  hero: { src: u("photo-1573496359142-b8d87734a5a2", 900), alt: "A smiling young professional in a blazer" },
  check: { src: u("photo-1454165804606-c3d57bc86b40", 900), alt: "Two people reviewing papers next to a laptop" },
  make: { src: u("photo-1586281380349-632531db7ed4", 900), alt: "A clipboard titled My Resume next to a laptop" },
  team: { src: u("photo-1522202176988-66273c2fd55f", 1000), alt: "Young people working together around a laptop" },
  success: { src: u("photo-1600880292203-757bb62b4baf", 1200), alt: "Two colleagues giving a high five at work" },
};
