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
          <div className="hero-name-panel">
            <h1 className="hero-name" aria-label="Saqib Muhammad"><span className="name-line">Saqib</span><span className="name-line name-reveal">Muhammad</span></h1>
          </div>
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
      <p className="stack-caption">THE TOOLS BEHIND THE IDEAS</p>
      <div className="skills-marquee" aria-label="Technologies and tools"><div className="skills-track">
        {[0, 1].map((copy) => <div className="skills-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
          {[
            { name: "Python", logo: "python/python-original.svg" }, { name: "Machine Learning", logo: "tensorflow/tensorflow-original.svg" }, { name: "React", logo: "react/react-original.svg" }, { name: "JavaScript", logo: "javascript/javascript-original.svg" }, { name: "HTML5", logo: "html5/html5-original.svg" }, { name: "CSS3", logo: "css3/css3-original.svg" }, { name: "Web Development", logo: "vscode/vscode-original.svg" }, { name: "Shopify", logo: "shopify/shopify-original.svg" }, { name: "C++", logo: "cplusplus/cplusplus-original.svg" },
          ].map((skill) => <span className="skill-item" key={skill.name}><img src={"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" + skill.logo} alt="" loading="lazy" /><span>{skill.name}</span></span>)}
        </div>)}
      </div></div>
    </div>
    {p.sections.map((section) => section === "expertise" ? <Expertise key={section} profile={p} /> : section === "projects" ? <SelectedProjects key={section} projects={projects} /> : section === "about" ? <AboutSnippet key={section} profile={p} /> : section === "certifications" ? <Certifications key={section} certificates={certificates} /> : <Experience key={section} profile={p} />)}
    <ContactCTA />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: p.name, url: siteUrl(), image: siteUrl() + p.photo, jobTitle: p.title, sameAs: p.socials.map((s) => s.url), knowsAbout: p.expertise.map((e) => e.title) }).replace(/</g, "\u003c") }} />
  </>;
}
