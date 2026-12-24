"use client";
import Image from "next/image";
import { useRef } from "react";
export function HeroPortrait({ photo, name }: { photo: string; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      className="hero-portrait"
      ref={ref}
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const b = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty(
          "--rx",
          `${(e.clientY - b.top - b.height / 2) / -90}deg`,
        );
        ref.current?.style.setProperty(
          "--ry",
          `${(e.clientX - b.left - b.width / 2) / 90}deg`,
        );
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty("--rx", "0deg");
        ref.current?.style.setProperty("--ry", "0deg");
      }}
    >
      <div className="portrait-frame">
        <Image
          src={photo || "/portrait.webp"}
          alt={`${name}, wearing a navy blazer with arms folded`}
          width={960}
          height={1200}
          priority
          sizes="(max-width: 760px) 90vw, 40vw"
        />
      </div>
      <div className="portrait-caption">
        <span>{name}</span>
        <span>AI, web and ecommerce</span>
      </div>
    </div>
  );
}

