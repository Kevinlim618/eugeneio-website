import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { policySections } from "./policy-text";

export const metadata: Metadata = {
  title: "Privacy Policy | Eugeneio",
  description: "How the Eugeneio website handles information and how to raise a privacy question.",
};

export default function PrivacyPolicyPage() {
  return <main className="privacy-page">
    <header className="privacy-header">
      <div className="container">
        <Link className="text-button privacy-back" href="/"><ArrowLeft aria-hidden="true" /> Back to Eugeneio</Link>
        <p className="eyebrow">Eugeneio</p>
        <h1>Privacy Policy</h1>
        <p className="privacy-description">How we handle information on the Eugeneio website.</p>
      </div>
    </header>

    <div className="container privacy-layout">
      <nav className="privacy-navigation" aria-label="Privacy policy contents">
        <h2>On this page</h2>
        <ol>{policySections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
      </nav>

      <article className="privacy-document" aria-label="Eugeneio privacy policy">
        {policySections.map(({ id, title, paragraphs }) => <section id={id} key={id} aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{title}</h2>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </article>
    </div>
  </main>;
}
