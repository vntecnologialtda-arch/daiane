import Image from "next/image";

export function BrandMark() {
  return (
    <div className="brand-mark">
      <Image
        src="/images/studio-daiane-cardoso-logo.png"
        alt="Logo do Studio Daiane Cardoso"
        width={160}
        height={160}
        className="salon-logo"
      />
    </div>
  );
}
