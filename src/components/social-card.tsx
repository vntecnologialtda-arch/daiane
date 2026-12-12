import { profile } from "@/data/profile";

// ImageResponse renderiza este componente em PNG, sem DOM ou next/image.
export function SocialCard({ portrait, logo }: { portrait: string; logo: string }) {
  return (
    <div style={{
      display: "flex", width: "100%", height: "100%", overflow: "hidden",
      background: "#0c0b0a", color: "#f3ede2",
    }}>
      <div style={{
        display: "flex", width: 640, height: 630,
        backgroundImage: `url(${portrait})`, backgroundSize: "cover",
        backgroundPosition: "center top",
      }}>
        <div style={{
          width: "100%", height: "100%",
          backgroundImage: "linear-gradient(90deg, transparent 57%, #0c0b0a 100%)",
        }} />
      </div>
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", width: 540, marginLeft: -30,
      }}>
        <div style={{
          width: 360, height: 360, borderRadius: 180, overflow: "hidden",
          backgroundImage: `url(${logo})`, backgroundSize: "cover",
        }} />
        <div style={{ marginTop: 38, fontSize: 34, letterSpacing: 7 }}>
          {profile.role.toUpperCase()}
        </div>
        <div style={{ marginTop: 14, fontSize: 27, color: "#dfbf85" }}>
          Maiobão · Paço do Lumiar, MA
        </div>
      </div>
    </div>
  );
}
