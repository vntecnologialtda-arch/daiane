import { ProfileSkeleton } from "@/components/profile-skeleton";

export default function Loading() {
  return (
    <main className="page-shell" aria-busy="true" aria-label="Carregando perfil do studio">
      <div className="profile-card">
        <ProfileSkeleton />
      </div>
    </main>
  );
}
