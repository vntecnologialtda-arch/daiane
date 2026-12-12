export type ProfileLink = {
  label: string;
  description: string;
  href: string | null;
  icon: "whatsapp" | "instagram" | "location";
  image: string;
};

export const profile = {
  name: "Daiane Cardoso",
  role: "Cabeleireira",
  links: [
    {
      label: "Agende seu horário",
      description: "Atendimento pelo WhatsApp",
      href: "https://wa.me/5598983123561?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20hor%C3%A1rio!",
      icon: "whatsapp",
      image: "/images/cards/agendamento-consulta.webp",
    },
    {
      label: "Instagram",
      description: "Trabalhos e novidades",
      href: "https://www.instagram.com/studio.daianecardoso/",
      icon: "instagram",
      image: "/images/cards/instagram-resultado.webp",
    },
    {
      label: "Localização",
      description: "Maiobão, Paço do Lumiar",
      href: "https://www.google.com/maps/search/?api=1&query=Studio+Daiane+Cardoso+Maiob%C3%A3o+Pa%C3%A7o+do+Lumiar",
      icon: "location",
      image: "/images/cards/localizacao-interior.webp",
    },
  ] satisfies ProfileLink[],
} as const;
