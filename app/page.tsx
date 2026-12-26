import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/landing/Chrome";
import MapStage from "@/components/landing/MapStage";
import RotatingWord from "@/components/landing/RotatingWord";
import WaitlistForm from "@/components/landing/WaitlistForm";

/* Landing page (Figma "LocalWise": desktop 53:2, tablet 53:583, phone 53:762).
   Sections: hero, map, points, reports, FAQ, closing waitlist form. */

const points = [
  {
    title: "Specific to your locale",
    text: "Cited reports on what customers ask, how you show up online, and more! Real insights specific to your community. No AI slop.",
    icon: "/landing/point-pin.svg",
    tone: "blue",
  },
  {
    title: "No AI learning curve",
    text: "Localwise requires no technical skill. It brings the value of AI to your small business hassle-free, with simple reports you'll actually use.",
    icon: "/landing/point-check.svg",
    tone: "green",
  },
  {
    title: "Free if you join early",
    text: "Sign up by the end of February 2027 and you can use Localwise for free, for life. No cost, no catch, and you can unsubscribe anytime.",
    icon: "/landing/point-star.svg",
    tone: "amber",
  },
];

const reports = [
  {
    title: "FAQ finder",
    text: "The types of questions people actually ask about your shop, with draft answers for your website or counter sign. Each one shows where it came from.",
    icon: "/landing/report-faq.svg",
    tone: "blue",
  },
  {
    title: "Local competition scan",
    text: "Who\u2019s nearby, including the less obvious rivals, what customers praise or complain about at each, and the gaps you could fill.",
    icon: "/landing/report-competition.svg",
    tone: "green",
  },
  {
    title: "Online presence check-up",
    text: "How your shop looks when a neighbor searches for it, from mismatched hours to what AI assistants say, plus a short fix list.",
    icon: "/landing/report-presence.svg",
    tone: "blue",
  },
  {
    title: "Grants and programs finder",
    text: "Grants, low-cost loans and local programs your shop likely qualifies for, with deadlines and links to apply.",
    icon: "/landing/report-grants.svg",
    tone: "amber",
  },
  {
    title: "Neighborhood watch",
    text: "Openings, closures, road work and city decisions near you that could change your foot traffic.",
    icon: "/landing/report-neighborhood.svg",
    tone: "gray",
  },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Why is Localwise free?",
    a: (
      <>
        Localwise is only free for a <strong>limited time</strong> to celebrate launch. Join the waitlist by the end of
        February 2027 and you keep free access for life.
      </>
    ),
  },
  {
    q: "How does it work?",
    a: "Localwise conducts business research on your behalf, so you can focus on running your small business. Select a report and Localwise gets to work.",
  },
  {
    q: "Where does report information come from?",
    a: "Localwise tracks down insights from public sources like map listings, review sites, social media, local news and city records\u2014so you don\u2019t have to.",
  },
  {
    q: "Does Localwise use AI?",
    a: "Yes, Localwise uses AI to conduct research, and every finding links to its source. Research is script-based to be environmentally friendly.",
  },
  {
    q: "Is Localwise private?",
    a: "Yes. Localwise never sells or shares your business information in any way. You can also delete your account and reports at any time.",
  },
  {
    q: "Who runs this thing?",
    a: "Localwise is built and operated by Joseph Brueggen \u2014 a small business owner working to help other small business owners.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="lp-hero">
          <div className="lp-container lp-hero-inner">
            <p className="lp-badge">
              <span className="lp-dot" aria-hidden="true" />
              <span>
                Join the waitlist by Feb 28, 2027 and you get Localwise <em>free for life</em>
              </span>
            </p>
            <h1 className="lp-title">
              <span className="visually-hidden">Effective, actionable insights for your local small business.</span>
              <span aria-hidden="true">
                Effective, actionable insights for your local <RotatingWord />
              </span>
            </h1>
            <p className="lp-lead">
              You focus on running your business. Localwise brings you the benefits of AI without all the hassle.
            </p>
            <WaitlistForm />
          </div>
        </div>

        <MapStage />

        <section className="lp-points" aria-label="Why Localwise">
          <div className="lp-container lp-points-inner">
            {points.map((p) => (
              <div key={p.title} className="lp-point">
                <span className={`lp-point-icon lp-point-icon-${p.tone}`} aria-hidden="true">
                  <img src={p.icon} width={22} height={22} alt="" />
                </span>
                <h2 className="lp-point-title">{p.title}</h2>
                <p className="lp-point-text">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-reports" aria-labelledby="lp-reports-title">
          <div className="lp-container lp-reports-inner">
            <h2 id="lp-reports-title" className="lp-section-title">
              Powerful insights to help you grow
            </h2>
            <ul className="lp-report-list">
              {reports.map((r) => (
                <li key={r.title} className="lp-report">
                  <span className={`lp-point-icon lp-point-icon-${r.tone}`} aria-hidden="true">
                    <img src={r.icon} width={22} height={22} alt="" />
                  </span>
                  <div className="lp-report-text">
                    <h3 className="lp-report-title">{r.title}</h3>
                    <p className="lp-report-desc">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lp-faq" aria-labelledby="lp-faq-title">
          <div className="lp-container">
            <h2 id="lp-faq-title" className="visually-hidden">
              Questions owners ask
            </h2>
            <div className="lp-faq-grid">
              {faqs.map((f) => (
                <div key={f.q} className="lp-faq-card">
                  <h3 className="lp-faq-q">{f.q}</h3>
                  <p className="lp-faq-a">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-closing" aria-labelledby="lp-closing-title">
          <div className="lp-container lp-closing-inner">
            <h2 id="lp-closing-title" className="lp-section-title">
              Get insights for your small business
            </h2>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
