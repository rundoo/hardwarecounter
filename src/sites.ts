// One codebase, several publications. SITE (env) picks which one builds.
export type Section = { name: string; path: string };
export type Site = {
  id: string;
  name: string;
  domain: string;
  tagline: string;
  description: string;
  fonts: string;
  sections: Record<string, Section>;
};

export const SITES: Record<string, Site> = {
  hardwarecounter: {
    id: "hardwarecounter",
    name: "Hardware Counter",
    domain: "hardwarecounter.com",
    tagline: "For independent hardware, paint, farm, lumber and garden stores",
    description: "News and analysis for owners of independent hardware, paint, farm, lumber and garden stores.",
    fonts: "family=Archivo:wght@500;600;700;800;900&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600",
    sections: {
      earnings: { name: "Earnings Calls", path: "/earnings/" },
      trade: { name: "Around the Trade", path: "/trade/" },
      technology: { name: "Technology", path: "/technology/" },
      game: { name: "Games", path: "/games/" },
    },
  },
  lumberretailer: {
    id: "lumberretailer",
    name: "Lumber Retailer",
    domain: "lumberretailer.com",
    tagline: "News, prices and technology for independent lumberyards",
    description: "News, lumber prices and technology for independent lumberyards and LBM dealers.",
    fonts: "family=Oswald:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;600",
    sections: {
      news: { name: "News", path: "/news/" },
      market: { name: "Lumber Market", path: "/market/" },
      trade: { name: "The LBM Desk", path: "/lbm-desk/" },
      technology: { name: "Technology", path: "/technology/" },
      game: { name: "Yard Quiz", path: "/quiz/" },
    },
  },
  gardenretailnews: {
    id: "gardenretailnews",
    name: "Garden Retail News",
    domain: "gardenretailnews.com",
    tagline: "For independent garden centers",
    description: "Plants, trends, big box watch and technology for independent garden centers.",
    fonts: "family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Nunito+Sans:wght@400;600;700",
    sections: {
      trends: { name: "Plants & Trends", path: "/trends/" },
      news: { name: "Big Box Watch", path: "/big-box/" },
      trade: { name: "From the Greenhouse", path: "/greenhouse/" },
      technology: { name: "Technology", path: "/technology/" },
      game: { name: "Quiz", path: "/quiz/" },
    },
  },
};

const id = process.env.SITE || "hardwarecounter";
if (!SITES[id]) throw new Error(`unknown SITE ${id}`);
export const SITE = SITES[id];
