"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps { items: NavItem[]; className?: string }

export function NavBar({ items, className }: NavBarProps) {
  const pathname = usePathname();
  return (
    <nav className={["tubelight-navbar", className].filter(Boolean).join(" ")} aria-label="Main navigation">
      <div className="tubelight-navbar__track">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.url || (item.url !== "/" && pathname.startsWith(`${item.url}/`));
          return (
            <Link key={item.name} href={item.url} className={`tubelight-navbar__item${active ? " is-active" : ""}`} aria-label={item.name} aria-current={active ? "page" : undefined}>
              <span className="tubelight-navbar__label">{item.name}</span>
              <span className="tubelight-navbar__icon" aria-hidden="true"><Icon size={18} strokeWidth={2.25} /></span>
              {active && <span className="tubelight-navbar__active" aria-hidden="true" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
