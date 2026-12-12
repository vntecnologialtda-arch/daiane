import { ProfileImage } from "@/components/profile-image";
import type { ProfileLink } from "@/data/profile";
import { LiquidGlassOverlay } from "@/components/liquid-glass-overlay";

type LinkButtonProps = {
  link: ProfileLink;
};

function LinkIcon({ icon }: Pick<ProfileLink, "icon">) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  if (icon === "instagram") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.7" />
        <circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "location") {
    return (
      <svg {...common}>
        <path d="M19 10.2c0 5-7 10.3-7 10.3S5 15.2 5 10.2a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M21.5 11.9a9.5 9.5 0 0 1-14 8.4l-5 1.3 1.4-4.9a9.5 9.5 0 1 1 17.6-4.8Z" />
      <path fill="currentColor" stroke="none" d="M8.8 6.8c.4 0 .6.1.8.6l.9 2c.1.3.1.5-.1.8l-.8 1c-.2.2-.2.4-.1.6a8.1 8.1 0 0 0 3.6 3c.3.1.5.1.7-.1l1-1.3c.2-.2.4-.2.7-.1l2.1 1c.3.1.4.3.4.5 0 1.6-1.5 2.7-3 2.6-3.6-.4-8.5-5-8.5-8 0-1.2.9-2.6 1.7-2.6Z" />
    </svg>
  );
}

export function LinkButton({ link }: LinkButtonProps) {
  const booking = link.icon === "whatsapp";
  const content = (
    <>
      <ProfileImage
        src={link.image}
        alt=""
        fill
        sizes={booking ? "(max-width: 460px) 95vw, 428px" : "(max-width: 460px) 46vw, 208px"}
        className="link-image"
      />
      <span className="link-photo-shade" aria-hidden="true" />
      <LiquidGlassOverlay />
      {!booking && <span className="link-icon"><LinkIcon icon={link.icon} /></span>}
      <span className="link-copy">
        <strong>{link.label}</strong>
        <span>{link.description}</span>
      </span>
      {booking && (
        <span className="booking-button">
          <LinkIcon icon={link.icon} />
          Agendar
        </span>
      )}
    </>
  );

  const className = booking ? "profile-link booking" : "profile-link tile";
  return link.href ? (
    <a className={className} data-icon={link.icon} href={link.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <div className={className} data-icon={link.icon} aria-disabled="true">{content}</div>
  );
}
