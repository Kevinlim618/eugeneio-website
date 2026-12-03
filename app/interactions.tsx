"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, LoaderCircle, Menu, X } from "lucide-react";

const links = [["Services","services"],["Industries","industries"],["Our Work","work"],["Technologies","technologies"],["About Us","about"],["Contact Us","contact"]];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <div className="navigation" onKeyDown={event => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }}>
    <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="site-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
      {links.map(([name,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>)}
    </nav>
  </div>;
}

export function DialogButton({ label, title, className = "", children }: { label: React.ReactNode; title: string; className?: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button className={className} type="button" onClick={() => dialog.current?.showModal()}>{label}</button>
    <dialog ref={dialog} aria-label={title}
      onClose={() => dialog.current?.querySelector("video")?.pause()}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest('a[href^="#"]')) dialog.current?.close();
      }}>
      <form method="dialog"><button className="dialog-close" aria-label="Close"><X size={20} /></button></form>
      <h2>{title}</h2>
      {children}
    </dialog>
  </>;
}

export function ContactForm() {
  const [submission, setSubmission] = useState<"idle" | "sending" | "confirmed" | "failed">("idle");
  const [available, setAvailable] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/inquiry", { signal: controller.signal })
      .then(response => response.ok ? response.json() : { available: false })
      .then(data => setAvailable(data.available === true))
      .catch(() => { if (!controller.signal.aborted) setAvailable(false); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (submission === "confirmed" || submission === "failed") confirmation.current?.scrollIntoView({ block: "nearest" });
  }, [submission]);

  return <form className="contact-form" method="post" action="/api/inquiry"
    aria-describedby={available === false ? "contact-preview" : undefined}
    onChange={() => { if (submission !== "sending") setSubmission("idle"); }}
    onSubmit={async event => {
      event.preventDefault();
      if (submission === "sending") return;
      const fields = Object.fromEntries(new FormData(event.currentTarget));
      setSubmission("sending");
      try {
        const response = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
        });
        const result = await response.json();
        if (!response.ok || result.sent !== true) {
          setError(result.error || "We could not send your inquiry. Please try again.");
          setSubmission("failed");
          return;
        }
        setSubmission("confirmed");
      } catch {
        setError("We could not reach inquiry delivery. Please try again.");
        setSubmission("failed");
      }
    }}>
    {available === false && <p className="preview-notice form-wide" id="contact-preview">Development preview. Inquiry delivery is unavailable.</p>}
    <label>Full Name<input required maxLength={120} name="name" autoComplete="name" placeholder="Jane Smith" /></label>
    <label>Work Email<input required maxLength={254} name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></label>
    <label>Company Name<input required maxLength={160} name="company" autoComplete="organization" placeholder="Your company name" /></label>
    <label>Phone Number (Optional)<input name="phone" maxLength={60} type="tel" autoComplete="tel" placeholder="+1 (555) 123-4567" /></label>
    <label className="form-wide">Service Required<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Project Development</option><option>Engineering Team Support</option><option>Both</option><option>Other</option></select></label>
    <label className="form-wide">Project Description<textarea name="project" rows={5} maxLength={4000} placeholder="Describe your project, goals, and timeline." required /></label>
    <div className="form-wide form-actions">
      <button type="submit" className="button primary" disabled={submission === "sending"}>
        Send Inquiry {submission === "sending" ? <LoaderCircle className="inquiry-spinner" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
      </button>
    </div>
    <div className="form-wide inquiry-status" role="status" aria-atomic="true" ref={confirmation}>
      {submission === "sending" && <p className="inquiry-pending">Sending inquiry…</p>}
      {submission === "failed" && <p className="inquiry-error">{error}</p>}
      {submission === "confirmed" && <div className="inquiry-success">
        <svg className="inquiry-success-mark" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="21" pathLength="1" />
          <path d="m15 24 6 6 12-13" pathLength="1" />
        </svg>
        <div className="inquiry-success-copy">
          <strong>Inquiry sent</strong>
          <p>Thanks for reaching out to Eugeneio.</p>
        </div>
      </div>}
    </div>
  </form>;
}

export function Newsletter() {
  const [status, setStatus] = useState("");
  return <form className="newsletter" onSubmit={event => { event.preventDefault(); setStatus("Subscriptions are unavailable in this preview."); }}>
    <div><input name="email" type="email" placeholder="Your email address" aria-label="Email address" required /><button aria-label="Subscribe">→</button></div>
    <p role="status">{status}</p>
  </form>;
}

export function CollaborationVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let pausedByViewer = false;

    function onPause() {
      if (inView && element?.paused && !element.ended) pausedByViewer = true;
    }

    function onPlay() {
      pausedByViewer = false;
    }

    function syncPlayback() {
      if (!element) return;

      if (preference.matches) return;

      if (inView && !pausedByViewer && element.paused) {
        // Native controls remain available if the browser blocks autoplay.
        void element.play().catch(() => {});
      } else if (!inView && !element.paused) {
        element.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.45;
      syncPlayback();
    }, { threshold: 0.45 });

    element.addEventListener("pause", onPause);
    element.addEventListener("play", onPlay);
    preference.addEventListener("change", syncPlayback);
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeEventListener("pause", onPause);
      element.removeEventListener("play", onPlay);
      preference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return <figure className="video-panel">
    <video ref={video} src="/collaboration.mp4" poster="/reference/collaboration-poster.webp"
      muted loop playsInline preload="none" aria-label="Two colleagues collaborating at a laptop"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <a href="/collaboration.mp4">Download the collaboration video</a>
    </video>
    <button className="video-toggle" type="button" aria-label={playing ? "Pause collaboration video" : "Play collaboration video"} onClick={() => {
      const element = video.current;
      if (!element) return;
      if (element.paused) void element.play().catch(() => {});
      else element.pause();
    }} />
  </figure>;
}









