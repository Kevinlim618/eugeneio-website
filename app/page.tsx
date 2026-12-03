import {
  ArrowRight, BadgeCheck, Box, BriefcaseBusiness, CircleCheck, ClipboardList, CloudUpload, CodeXml,
  Handshake, Heart, MessageCircle,
  Monitor, Plug, Plus, RefreshCw, Rocket, Search, Settings, SlidersHorizontal, Smartphone, SquareCheckBig,
  Sparkles, Sun, UsersRound, Workflow,
} from "lucide-react";
import { CollaborationVideo, ContactForm, DialogButton, Navigation, Newsletter } from "./interactions";
import { TechnologyGroups } from "./technologies";
import { projects } from "./projects";
import { industries } from "./industries";

import { ProjectGrid } from "./project-grid";
import { EngineeringSupportIcon, ProjectDevelopmentIcon } from "./service-icons";

const services = [
  {
    icon: ProjectDevelopmentIcon, title: "Project Development",
    description: "We collaborate with clients to develop new software projects, improve existing products, and solve technical challenges.",
    capabilities: [[Smartphone, "Web and mobile applications"], [Sparkles, "AI development and integration"], [Plug, "APIs and system integration"], [RefreshCw, "Software modernization and maintenance"]],
  },
  {
    icon: EngineeringSupportIcon, title: "Engineering Team Support",
    description: "We provide experienced engineers to work alongside your existing team, increasing development capacity and technical expertise.",
    capabilities: [[UsersRound, "Dedicated software engineers"], [Box, "Technical consulting and architecture"], [CodeXml, "Code review and optimization"], [Handshake, "Ongoing development support"]],
  },
] as const;

const capabilities = [
  [Monitor, "Frontend Development", "Responsive web applications and interfaces."],
  [SlidersHorizontal, "Backend Development", "APIs, integrations, and server-side systems."],
  [Smartphone, "Mobile Development", "Native and cross-platform iOS and Android applications."],
  [Sun, "AI & Machine Learning", "AI integrations, automation, and intelligent product features."],
  [CloudUpload, "Cloud & DevOps", "Cloud infrastructure, deployment, and CI/CD."],
  [Box, "Software Architecture", "System design, modernization, and scalability."],
  [Heart, "UI/UX Design", "User-centered product design and design systems."],
  [SquareCheckBig, "Quality Assurance", "Automated and manual testing for reliable software."],
] as const;

const process = [
  [Search, "Understand", "Learn about your goals, requirements, and technical context."],
  [ClipboardList, "Align", "Define scope, priorities, and responsibilities together."],
  [Plug, "Integrate", "Adapt to your codebase, tools, and engineering workflows."],
  [CodeXml, "Develop", "Build features, solve technical challenges, and share progress."],
  [Rocket, "Deliver & Support", "Help release the software and support it as your needs evolve."],
] as const;

const advantages = [
  [BriefcaseBusiness, "Engineering Expertise", "Experienced software engineers."],
  [Settings, "Efficiency", "Focused and productive delivery."],
  [Workflow, "Flexibility", "Support adapted to your needs."],
  [BadgeCheck, "Quality", "Reliable and maintainable software."],
  [MessageCircle, "Communication", "Direct and transparent collaboration."],
  [Handshake, "Team Integration", "Work naturally within your team."],
] as const;

const team = [
  ["daniel", "Software Architect", "/reference/software-architect.webp"],
  ["jamie", "UX/UI Engineer", "/reference/technical-lead.webp"],
  ["emma", "Frontend Engineer", "/reference/frontend-engineer.webp"],
  ["liam", "Backend Engineer", "/reference/backend-engineer.webp"],
  ["alex", "DevOps Engineer", "/reference/devops-engineer.webp"],
  ["quality", "Quality Engineer", "/reference/quality-engineer.webp"],
];

const faq = [
  ["Can you work with our existing engineering team?", "Yes. We work alongside your engineering team and adapt to your tools, technical standards, and workflows."],
  ["Can you contribute to an existing software project?", "Yes. We can add features, improve existing software, and help resolve technical challenges."],
  ["Can you help develop a new software product?", "Yes. We work with you to define requirements, build, and deliver a new software product."],
  ["What technologies do you work with?", "We work with web, mobile, cloud, and AI technologies. See the technology stack for examples."],
];

function Section({ id, label, title, description, tone = "", children }: {
  id: string; label: string; title: string; description: string; tone?: string; children: React.ReactNode;
}) {
  return <section className={`section ${tone}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="container">
      <header className="section-heading">
        <p className="eyebrow">{label}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="description">{description}</p>
      </header>
      {children}
    </div>
  </section>;
}

function Brand() {
  return <a className="brand" href="/" aria-label="Eugeneio home">
    <img src="/reference/eugeneio-logo.webp" alt="" width={636} height={165} />
  </a>;
}

function Arrow() { return <ArrowRight aria-hidden="true" />; }

function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div className="footer-about">
        <Brand />
        <p>We help clients develop their projects and support their engineering teams.</p>
      </div>
      <nav aria-label="Footer services"><h2>Services</h2><a href="#services">Project Development</a><a href="#services">Engineering Team Support</a></nav>
      <nav aria-label="Footer industries"><h2>Industries</h2>{industries.slice(0, 5).map(({ name }) => <a href="#industries" key={name}>{name}</a>)}</nav>
      <nav aria-label="Footer company"><h2>Company</h2><a href="#about">About Us</a><a href="#team">Our Team</a><a href="#work">Our Work</a><a href="#contact">Contact Us</a></nav>
      <div className="footer-news"><h2>Stay in Touch</h2><p>Get updates and insights from Eugeneio.</p><Newsletter /></div>
    </div>
    <div className="footer-bottom"><p>© 2026 Eugeneio. All rights reserved.</p><div>
      <a href="/privacy-policy">Privacy Policy</a>
    </div></div>
  </div></footer>;
}

const phoneFrames = {
  bookinggpt: { x: 16, y: 12, width: 193, height: 397, radius: 32 },
  hotely: { x: 24, y: 112, width: 175, height: 358, radius: 32 },
  roomee: { x: 31, y: 118, width: 160, height: 329, radius: 24 },
  shop: { x: 20, y: 83, width: 182, height: 371, radius: 32 },
} as const;

function AppPreview({ projectId, title }: { projectId: keyof typeof phoneFrames; title: string }) {
  const { x, y, width, height, radius } = phoneFrames[projectId];
  const clipId = `phone-frame-${projectId}`;

  return <svg className="project-phone" viewBox={`${x} ${y} ${width} ${height}`} role="img" aria-label={`${title} app preview`}>
    <defs><clipPath id={clipId}><rect x={x} y={y} width={width} height={height} rx={radius} /></clipPath></defs>
    <image href={`/work/${projectId}-screen.webp`} width={222} height={480} clipPath={`url(#${clipId})`} />
  </svg>;
}
export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header"><div className="container header-row">
      <Brand /><Navigation /><a className="button primary head-cta" href="#contact">Let&apos;s Talk <Arrow /></a>
    </div></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">We help clients develop their projects and <em>support their engineering teams.</em></h1>
          <p>Eugeneio collaborates with clients to develop web, mobile, and AI software projects, providing experienced engineers and technical expertise to support their existing teams.</p>
          <div className="hero-actions"><a className="button primary" href="#contact">Let&apos;s Work Together <Arrow /></a><a className="button outline" href="#work">Explore Our Work</a></div>
        </div>
        <div className="hero-visual">
          <svg className="hero-clip-definition" width="0" height="0" aria-hidden="true">
            <defs><clipPath id="hero-photo-contour" clipPathUnits="objectBoundingBox">
              <path d="M0 0 H1 V.73 L.46 .96 C.34 1 .24 .93 .19 .78 Z" />
            </clipPath></defs>
          </svg>
          <div className="hero-photo">
          <img src="/reference/office-hero.webp" alt="Bright office with shared desks, laptops, and a planning whiteboard" fetchPriority="high" />
        </div></div>
      </div></section>

      <section id="about" className="section about-section" aria-labelledby="about-title">
        <div className="container">
          <div className="about-grid">
            <div className="about-copy">
              <header>
                <p className="eyebrow">About Eugeneio</p>
                <h2 id="about-title">Your partner in software development.</h2>
              </header>
              <p>We’re a software development team working alongside clients to develop, improve, and maintain their software projects.</p>
              <p>We bring experienced engineers and technical expertise to support your team and deliver high-quality software.</p>
              <ul className="checks">{["Experienced engineering team", "Flexible engagement models", "A long-term, collaborative partnership"].map(item => <li key={item}><CircleCheck aria-hidden="true" />{item}</li>)}</ul>
            </div>
            <img className="about-image" src="/reference/about-workspace.webp" alt="Angled desktop monitor displaying source code on a desk beside a white mug" loading="lazy" />
          </div>
        </div>
      </section>

      <Section id="services" tone="tinted" label="What We Do" title="Our Services" description="Helping clients develop their projects and support their engineering teams.">
        <div className="service-grid">{services.map(({ icon: Icon, title, description, capabilities }) => <article className="card service-card" key={title}>
          <Icon className="service-icon" aria-hidden="true" />
          <h3>{title}</h3><p>{description}</p>
          <ul className="checks">{capabilities.map(([CapabilityIcon, item]) => <li key={item}><CapabilityIcon aria-hidden="true" />{item}</li>)}</ul>
          <DialogButton title={title} label={<>Learn More <Arrow /><span className="sr-only"> about {title}</span></>} className="text-button">
            <p>{description}</p><ul className="checks">{capabilities.map(([CapabilityIcon, item]) => <li key={item}><CapabilityIcon aria-hidden="true" />{item}</li>)}</ul><a href="#contact" className="button primary">Let&apos;s Talk <Arrow /></a>
          </DialogButton>
        </article>)}</div>
      </Section>

      <section id="industries" className="section industry-section" aria-labelledby="industries-title">
        <div className="container">
          <div className="industry-layout">
            <div className="industry-intro">
              <p className="eyebrow">Who We Work With</p>
              <h2 id="industries-title">Industries We Serve</h2>
              <div className="industry-overview">
                <p>In today&apos;s digital landscape, &ldquo;Innovation with persuasion&rdquo; is essential across industries, including IT. Our extensive industry expertise empowers your business with custom software design and development services.</p>
                <p>We support our clients from idea inception to strategy, research, quality assurance, technology consulting, and post-development support.</p>
                <p>Eugeneio has honed its software development skills through rich technical expertise and proven experience across various business domains.</p>
              </div>
            </div>
            <ul className="industry-list" aria-label="Industries">
              {industries.map(({ name, icon: Icon, image, summary }) => <li key={name}>
                <article className="industry-playing-card">
                  <div className="industry-list-photo">
                    <img src={`/industries/${image}.webp`} alt="" width={640} height={400} loading="lazy" />
                  </div>
                  <div className="industry-list-body">
                    <span className="industry-list-icon"><Icon aria-hidden="true" /></span>
                    <div className="industry-list-copy"><h3>{name}</h3><p>{summary}</p></div>
                  </div>
                </article>
              </li>)}
            </ul>
          </div>
        </div>
      </section>

      <Section id="work" tone="tinted" label="Selected Projects" title="Our Work" description="Explore storefronts, AI platforms, and mobile apps across commerce, healthcare, travel, and hospitality.">
        <ProjectGrid>
          {projects.map(project => <article className="card project-card" key={project.id}>
            <div className={project.app ? "project-media app-preview" : "project-media"}>
              {project.app ? <AppPreview projectId={project.id} title={project.title} /> : <img src={`/work/${project.id}.webp`} alt="" loading="lazy" />}
            </div>
            <div className="project-copy">
              <span className="category">{project.industry}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a className="text-button" href={project.href}>
                {project.app ? "View on the App Store" : "Visit Website"} <Arrow /><span className="sr-only"> for {project.title}</span>
              </a>
            </div>
          </article>)}
        </ProjectGrid>
      </Section>

      <Section id="expertise" label="Technical Expertise" title="Our Engineering Capabilities" description="We bring technical expertise across multiple areas of software development.">
        <div className="capability-grid">{capabilities.map(([Icon, title, description]) => <article className="card capability-card" key={title}>
          <span className="icon-box"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </Section>

      <Section id="technologies" tone="tinted" label="Technologies" title="Technologies We Work With" description="We work across the software stack and adapt to your existing technical environment.">
        <TechnologyGroups />
      </Section>

      <Section id="process" label="How We Work" title="Our Development Process" description="A clear and collaborative process from understanding to long-term support.">
        <ol className="steps">{process.map(([Icon, name, description], index) => <li key={name}>
          <div className="step-meta" aria-hidden="true">
            <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
            <Icon />
          </div>
          <h3>{name}</h3><p>{description}</p>
        </li>)}</ol>
      </Section>

      <Section id="why" tone="tinted" label="Why Eugeneio" title="Software development with a team you can rely on." description="We bring engineering expertise, practical experience, and reliable collaboration to our clients’ projects and teams.">
        <div className="why-grid"><CollaborationVideo /><div className="benefit-grid">{advantages.map(([Icon, title, description]) => <article key={title} className="card benefit-card">
          <Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div>
        </article>)}</div></div>
      </Section>

      <Section id="team" label="Our Team" title="Meet the People Behind Eugeneio." description="A team of software professionals working together to develop client projects and support engineering teams.">
        <div className="team-grid">{team.map(([id, role, photo]) => <article key={id} className="card team-card">
          <img src={photo ?? `/reference/${id}.png`} alt="" loading="lazy" />
          <div><h3>{role}</h3></div>
        </article>)}</div>
      </Section>

      <Section id="faq" label="FAQ" title="Frequently Asked Questions" description="Answers to common questions about our services, process, and engagement.">
        <div className="faq-list">{faq.map(([question, answer]) => <details name="faq" key={question}>
          <summary>{question}<Plus aria-hidden="true" /></summary><p>{answer}</p>
        </details>)}</div>
      </Section>

      <Section id="contact" tone="tinted contact-section" label="Contact Us" title="Let’s Discuss Your Project and Team Needs." description="Whether you need help developing a software project or additional engineering expertise for your team, we’d love to hear from you.">
        <ContactForm />
      </Section>
    </main>
    <Footer />
  </>;
}














































