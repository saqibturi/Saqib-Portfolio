"use client";
import Image from "next/image";

export function HeroPortrait({ photo, name }: { photo: string; name: string }) {
  return (
    <div className="hero-portrait">
      <svg className="ai-orbit" viewBox="0 0 520 520" aria-hidden="true">
        <circle className="orbit-track" cx="260" cy="260" r="206" />
        <circle className="orbit-track orbit-track-inner" cx="260" cy="260" r="174" />
        <path className="orbit-star" d="M454 246 459 258 472 260 459 264 454 277 450 264 437 260 450 258Z" />
        <g className="orbit-rotating">
          <path className="orbit-arc" d="M 84 222 A 178 178 0 0 1 390 122" />
          <path className="orbit-arc orbit-arc-second" d="M 432 298 A 178 178 0 0 1 169 424" />
          <g className="orbit-network">
            <path d="M95 200 166 148 218 88 276 146 364 102 412 174 450 248 392 320 412 398 328 424 260 456 194 408 111 366 78 286 95 200Z" />
            <path d="M166 148 192 246 111 366M218 88 252 204 328 424M276 146 340 232 392 320M364 102 340 232 412 398M95 200 192 246 78 286 194 408M192 246 260 332 328 424M252 204 340 232 260 332 194 408M450 248 340 232 412 174" />
            <circle cx="95" cy="200" r="4" /><circle cx="166" cy="148" r="4" /><circle cx="218" cy="88" r="4" /><circle cx="276" cy="146" r="4" /><circle cx="364" cy="102" r="4" /><circle cx="412" cy="174" r="4" /><circle cx="450" cy="248" r="5" /><circle cx="392" cy="320" r="4" /><circle cx="412" cy="398" r="4" /><circle cx="328" cy="424" r="4" /><circle cx="260" cy="456" r="4" /><circle cx="194" cy="408" r="4" /><circle cx="111" cy="366" r="4" /><circle cx="78" cy="286" r="4" /><circle cx="192" cy="246" r="5" /><circle cx="252" cy="204" r="4" /><circle cx="340" cy="232" r="5" /><circle cx="260" cy="332" r="4" />
          </g>
        </g>
      </svg>
      <div className="portrait-frame">
        <Image src={photo || "/portrait.webp"} alt={name + ", wearing a black blazer with arms folded"} width={850} height={1210} priority sizes="(max-width: 760px) 80vw, 36vw" />
      </div>
    </div>
  );
}
