import { Alex_Brush } from "next/font/google";
import { ProfileImage } from "@/components/profile-image";
import { BrandMark } from "@/components/brand-mark";
import { LinkButton } from "@/components/link-button";
import { ProfileFooter } from "@/components/profile-footer";
import { ProfileSkeleton } from "@/components/profile-skeleton";
import { VerifiedBadge } from "@/components/verified-badge";
import { profile } from "@/data/profile";

const nameFont = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export function ProfileCard() {
  return (
    <article className="profile-card">
      <header className="profile-hero">
        <ProfileImage
          src="/images/daiane-portrait.png"
          alt="Daiane Cardoso sorrindo com uma tesoura de cabeleireira na mão"
          fill
          preload
          sizes="(max-width: 460px) 100vw, 460px"
          className="portrait-image"
        />
        <BrandMark />
        <div className="profile-heading">
          <p className="eyebrow">Studio de beleza</p>
          <h1 className={nameFont.className}>
            {profile.name}
            <VerifiedBadge />
          </h1>
          <p className="profile-role">{profile.role}</p>
        </div>
      </header>

      <nav className="profile-links" aria-label="Links de contato e redes sociais">
        {profile.links.map((link) => (
          <LinkButton key={link.icon} link={link} />
        ))}
      </nav>

      <ProfileFooter />
      <div className="profile-intro">
        <ProfileSkeleton />
      </div>
    </article>
  );
}
