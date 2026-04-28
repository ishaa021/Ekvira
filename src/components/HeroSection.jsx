import { CalendarDays, Search, ShieldCheck, Sparkles, Users, WalletCards } from "lucide-react";
import { budgets, destinationOptions, searchFilters } from "../data/travelData";

export default function HeroSection({ filters, onFilterChange, onSearch }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">Mumbai's favourite travel tour planner</p>
          <h1>Explore the World, Your Way</h1>
          <p>
            Shortlist handpicked trips, compare budgets, and plan a custom itinerary with a local
            travel team that stays available on WhatsApp.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#/domestic">
              Browse Packages
            </a>
            <a className="secondary-btn" href="#/customize">
              <Sparkles size={18} /> Plan Custom Trip
            </a>
          </div>
          <div className="stats" aria-label="Travel agency highlights">
            <span>
              <strong>5,200+</strong> Travellers
            </span>
            <span>
              <strong>120+</strong> Destinations
            </span>
            <span>
              <strong>24/7</strong> Support
            </span>
          </div>
        </div>
        <div className="hero-panel" aria-label="Popular selling categories">
          <div className="floating-card card-one">
            <Sparkles size={18} />
            Fast sellers: Goa, Kerala, Thailand
          </div>
          <div className="floating-card card-two">
            <ShieldCheck size={18} />
            Secure booking with clear inclusions
          </div>
          <div className="glass-card">
            <p>Recommended</p>
            <h2>Kashmir Scenic Escape</h2>
            <span>6-7 Nights | ₹35,000 - ₹60,000</span>
          </div>
        </div>
      </div>

      <form className="search-card" aria-label="Search tour packages" onSubmit={onSearch}>
        <div className="tabs" role="list" aria-label="Package filters">
          {searchFilters.map((item) => (
            <button
              className={filters.activeFilter === item ? "active" : ""}
              type="button"
              key={item}
              onClick={() => onFilterChange("activeFilter", item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label>
          <span>Destination</span>
          <div>
            <Search size={18} />
            <input
              list="destination-options"
              placeholder="City, town or country"
              value={filters.destinationQuery}
              onChange={(event) => onFilterChange("destinationQuery", event.target.value)}
            />
            <datalist id="destination-options">
              {destinationOptions.map((item) => (
                <option value={item} key={item} />
              ))}
            </datalist>
          </div>
        </label>
        <label>
          <span>Travel Date</span>
          <div>
            <CalendarDays size={18} />
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={filters.travelDate}
              onChange={(event) => onFilterChange("travelDate", event.target.value)}
            />
          </div>
        </label>
        <label>
          <span>Travellers</span>
          <div>
            <Users size={18} />
            <select className="search-select" value={filters.travellers} onChange={(event) => onFilterChange("travellers", event.target.value)}>
              <option value="1">1 Traveller</option>
              <option value="2">2 Travellers</option>
              <option value="4">4 Travellers</option>
              <option value="group">Group</option>
            </select>
          </div>
        </label>
        <label>
          <span>Budget Range</span>
          <div>
            <WalletCards size={18} />
            <select className="search-select" value={filters.budget} onChange={(event) => onFilterChange("budget", event.target.value)}>
              {budgets.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </label>
        <button className="search-btn" type="submit">
          Search
        </button>
        {filters.searchNote && <p className="search-note">{filters.searchNote}</p>}
      </form>
    </section>
  );
}
