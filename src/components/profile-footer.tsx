import Image from "next/image";
import { profile } from "@/data/profile";

export function ProfileFooter() {
  return (
    <footer className="profile-footer">
      <p>© 2026 Studio {profile.name}. Todos os direitos reservados.</p>
      <div className="developer-credit">
        <a href="https://panelnix.xyz/" target="_blank" rel="noreferrer">
          Desenvolvido por
          <Image
            src="/images/panelnix-klavika.svg"
            alt="PanelNix Technologies"
            width={157}
            height={16}
            unoptimized
          />
        </a>
      </div>
    </footer>
  );
}
