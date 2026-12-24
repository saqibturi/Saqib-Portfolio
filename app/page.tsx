import { Certifications } from "@/components/certifications";
import type { Metadata } from "next";
import { HeroPortrait } from "@/components/hero-portrait";
import Link from "next/link";
import { ArrowUpRight, Download, ArrowRight } from "lucide-react";
import { getProfile, getProjects, getCertificates } from "@/lib/data";
import { siteUrl } from "@/lib/profile";
import { Expertise, SelectedProjects, AboutSnippet, Experience, ContactCTA } from "@/components/public";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const [p, projects, certificates] = await Promise.all([getProfile(), getProjects(), getCertificates()]);
  return <>
    <div className="hero-stage">
      <section className="container hero">
        <div className="hero-copy">
          <h1 className="hero-name" aria-label="Saqib Muhammad"><span className="name-line">Saqib</span><span className="name-line name-reveal">Muhammad</span></h1>
          <div className="hero-specialties" aria-label="Roles">
            <span>AI Engineer</span>
            <span>Full Stack Developer</span>
          </div>
        </div>
        <HeroPortrait photo="/portrait-cutout.png" name={p.name} />
        <div className="hero-copy hero-intro-copy">
          <p className="hero-kicker">A little about me</p>
          <h2 className="hero-intro-title">Building useful things with AI and code</h2>
          <p className="hero-description">I’m Saqib, an AI Engineer and developer. I enjoy building websites, applications, and chatbots, exploring machine learning, and working on digital products. I also have experience in e-commerce and Shopify development.</p>
          <div className="actions">
            <Link className="button" href="/projects">Explore my work <ArrowUpRight size={19} /></Link>
            <Link className="button secondary" href="/contact">Get in touch <ArrowRight size={19} /></Link>
          </div>
        </div>
      </section>
    </div>
    <div className="skills-strip">
