import { profile } from "@/data/profile";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_URL ||
  (productionHost ? `https://${productionHost}` : `http://localhost:${process.env.PORT || 3000}`);

export const site = {
  url: new URL("/", origin),
  name: `Studio ${profile.name}`,
  title: `${profile.name} · Cabeleireira em Paço do Lumiar, MA`,
  description: "Agende seu horário pelo WhatsApp com Daiane Cardoso, cabeleireira no Maiobão, em Paço do Lumiar (MA). Veja os trabalhos no Instagram e encontre o salão.",
  image: {
    url: new URL("/og-daiane-cardoso.png", origin).href,
    type: "image/png",
    width: 1200,
    height: 630,
    alt: "Daiane Cardoso, cabeleireira no Maiobão, em Paço do Lumiar, ao lado da marca do studio.",
  },
};
