import { whatsappNumber } from "../data/travelData";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div>
        <p className="eyebrow">Ready to discover your next destination?</p>
        <h2>Chat with a travel expert today.</h2>
      </div>
      <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
        Chat on WhatsApp
      </a>
    </section>
  );
}
