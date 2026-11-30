import ReportStack from "@/components/landing/ReportStack";

/*
 * "Map arch stage" from the Figma landing frames (53:17 desktop, 53:598
 * tablet, 53:777 phone): a street-map disc with the shop pin, three nearby
 * place chips, and the weekly report stack. The map and chips are
 * decorative (aria-hidden); the report stack carries the content.
 * Places are fictional.
 */

const places = [
  { key: "cup", name: "Corner Cup", note: "New café, opened this month", icon: "/landing/chip-cup.svg" },
  { key: "rye", name: "Rye & Rise", note: "Bakery, closes 3pm", icon: "/landing/chip-bread.svg" },
  { key: "market", name: "Farmers market", note: "Saturday mornings", icon: "/landing/chip-market.svg" },
];

export function MapDisc() {
  return (
    <div className="ms-disc" aria-hidden="true">
      <img className="ms-streets" src="/landing/streets.svg" width={880} height={880} alt="" />
      <div className="ms-pin">
        <img className="ms-ring-outer" src="/landing/pin-ring-outer.png" width={240} height={240} alt="" />
        <img className="ms-ring-inner" src="/landing/pin-ring-inner.png" width={140} height={140} alt="" />
        <img className="ms-shop" src="/landing/shop-icon.svg" width={74} height={74} alt="" />
        <span className="ms-here">Your Business</span>
      </div>
    </div>
  );
}

export function PlaceChips() {
  return (
    <>
      {places.map((p) => (
        <div key={p.key} className={`ms-chip ms-chip-${p.key}`} aria-hidden="true">
          <span className="ms-chip-icon">
            <img src={p.icon} width={20} height={20} alt="" />
          </span>
          <span className="ms-chip-text">
            <span className="ms-chip-name">{p.name}</span>
            <span className="ms-chip-note">{p.note}</span>
          </span>
        </div>
      ))}
    </>
  );
}

export default function MapStage() {
  return (
    <section className="ms" aria-label="A sample weekly report">
      <div className="ms-inner">
        <MapDisc />
        <PlaceChips />
        <div className="ms-report">
          <ReportStack />
        </div>
      </div>
    </section>
  );
}
