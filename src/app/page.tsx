import { ProfileCard } from "@/components/profile-card";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

const salon = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: site.name,
  description: site.description,
  url: site.url.href,
  image: site.image.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Paço do Lumiar",
    addressRegion: "MA",
    addressCountry: "BR",
  },
  sameAs: profile.links.find((link) => link.icon === "instagram")?.href,
  hasMap: profile.links.find((link) => link.icon === "location")?.href,
};

export default function Home() {
  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(salon).replace(/</g, "\\u003c") }}
      />
      <ProfileCard />
    </main>
  );
}
