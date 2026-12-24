"use client";
import Image from "next/image";


export function HeroPortrait({ photo, name }: { photo: string; name: string }) {
  return (
    <div className="hero-portrait">
      <div className="portrait-frame">
        <Image src={photo || "/portrait.webp"} alt={name + ", wearing a black blazer with arms folded"} width={850} height={1210} priority sizes="(max-width: 760px) 80vw, 36vw" />
      </div>
    </div>
  );
}

