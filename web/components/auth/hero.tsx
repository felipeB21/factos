import Image from "next/image";

export default function HeroAuth() {
  return (
    <div>
      <Image
        src={"/factos.png"}
        alt="Factos"
        width={300}
        height={300}
        className="w-auto h-auto"
        priority
      />
    </div>
  );
}
