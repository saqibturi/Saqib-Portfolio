"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BriefcaseBusiness, FileText, Home, UserRound } from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";

export function Navigation({ name }: { name: string }) {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="wordmark" aria-label={name + " home"}>
          <Image src="/logo.png" alt={name + " logo"} width={172} height={54} priority sizes="(max-width: 760px) 154px, 210px" style={{ width: "clamp(146px, 16vw, 200px)", height: "auto", display: "block", objectFit: "contain" }} />
        </Link>
        <NavBar items={[
          { name: "Home", url: "/", icon: Home },
          { name: "Projects", url: "/projects", icon: BriefcaseBusiness },
          { name: "PersonaIQ", url: "/twin", icon: UserRound },
          { name: "About", url: "/about", icon: UserRound },
          { name: "Certifications", url: "/certifications", icon: FileText },
        ]} />
        <Link className="nav-talk-pill" href="/contact" aria-current={path === "/contact" ? "page" : undefined}>
          Let’s talk <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
