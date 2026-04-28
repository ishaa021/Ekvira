import { ChevronRight } from "lucide-react";
import { steps } from "../data/travelData";

export default function ProcessSection() {
  return (
    <section className="section process" id="customize">
      <div className="section-head centered">
        <div>
          <p className="eyebrow">Customize your trip</p>
          <h2>Plan, book, travel. That simple.</h2>
        </div>
      </div>
      <div className="steps">
        {steps.map(([title, text], index) => (
          <article className="step-card transition duration-300 hover:-translate-y-1 hover:shadow-travel" key={title}>
            <span>{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-7xl">
        <a
          href="#/customize"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sky px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
        >
          Start Custom Enquiry <ChevronRight size={18} />
        </a>
      </div>
    </section>
  );
}
