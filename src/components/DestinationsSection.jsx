import { ArrowRight } from "lucide-react";
import { destinations } from "../data/travelData";

export default function DestinationsSection() {
  const getDestinationHref = (destination) => {
    if (destination.packageType === "International") return "#/international";
    return "#/domestic";
  };

  return (
    <section className="section" id="destinations">
      <div className="section-head">
        <div>
          <p className="eyebrow">Explore</p>
          <h2>Popular destinations customers love</h2>
        </div>
        <a href="#/gallery">
          View All Destinations <ArrowRight size={16} />
        </a>
      </div>
      <div className="destination-grid">
        {destinations.map((destination) => (
          <a className="destination-card" href={getDestinationHref(destination)} key={destination.name}>
            <img src={destination.image} alt={`${destination.name} travel destination`} />
            <div>
              <span>{destination.status}</span>
              <h3>{destination.name}</h3>
              <p>
                {destination.tag} | {destination.duration} | {destination.packageType}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
