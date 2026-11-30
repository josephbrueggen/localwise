import { SiteFooter, SiteHeader } from "@/components/landing/Chrome";
import MapStage from "@/components/landing/MapStage";
import RotatingWord from "@/components/landing/RotatingWord";
import WaitlistForm from "@/components/landing/WaitlistForm";

/* Landing page (Figma "LocalWise": desktop 53:2, tablet 53:583, phone 53:762). */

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
    text: "Sign up before February 2027 and you can use Localwise for free, for life. No cost, no catch, and you can unsubscribe anytime.",
    icon: "/landing/point-star.svg",
    tone: "amber",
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
                Join the waitlist before Feb 10, 2027 and you get Localwise <em>free for life</em>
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
      </main>

      <SiteFooter />
    </>
  );
}
