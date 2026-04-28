import { useMemo, useState } from "react";
import PackageCard from "../components/PackageCard";
import { packages } from "../data/travelData";
import { filterPackages, getUniqueValues, sortPackages } from "../utils/packageFilters";

const initialFilters = {
  budget: "All",
  duration: "All",
  destination: "All",
  meals: "All",
};

const durationOptions = [
  ["All", "Any Duration"],
  ["Short", "Up to 5 days"],
  ["Medium", "6 to 8 days"],
  ["Long", "9+ days"],
];

export default function PackageListingPage({ category }) {
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("most-popular");
  const [page, setPage] = useState(1);

  const categoryPackages = useMemo(() => packages.filter((item) => item.category === category), [category]);
  const destinations = useMemo(() => getUniqueValues(categoryPackages, "destination"), [categoryPackages]);
  const budgets = useMemo(() => getUniqueValues(categoryPackages, "budget"), [categoryPackages]);

  const visiblePackages = useMemo(() => {
    const filtered = filterPackages(categoryPackages, { ...filters, category });
    return sortPackages(filtered, sortBy);
  }, [category, categoryPackages, filters, sortBy]);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(visiblePackages.length / pageSize));
  const paginatedPackages = visiblePackages.slice(0, page * pageSize);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  return (
    <section className="listing-page">
      <div className="listing-hero">
        <p className="eyebrow">{category} packages</p>
        <h1>{category} Tour Packages</h1>
        <p>Filter by budget, duration, destination, and meals to find the right trip faster.</p>
      </div>

      <div className="listing-shell">
        <aside className="filters-panel" aria-label={`${category} package filters`}>
          <h2>Filters</h2>
          <label>
            Category
            <select value={category} disabled>
              <option>{category}</option>
            </select>
          </label>
          <label>
            Budget
            <select value={filters.budget} onChange={(event) => updateFilter("budget", event.target.value)}>
              {budgets.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Duration
            <select value={filters.duration} onChange={(event) => updateFilter("duration", event.target.value)}>
              {durationOptions.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Destination
            <select value={filters.destination} onChange={(event) => updateFilter("destination", event.target.value)}>
              {destinations.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Meals Included
            <select value={filters.meals} onChange={(event) => updateFilter("meals", event.target.value)}>
              <option value="All">Any Meal Plan</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Meals">Meals</option>
              <option value="Dinner">Dinner</option>
            </select>
          </label>
        </aside>

        <div className="listing-content">
          <div className="listing-toolbar">
            <p>{visiblePackages.length} packages found</p>
            <label>
              Sort
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="most-popular">Most Popular</option>
                <option value="price-low-high">Price low-high</option>
                <option value="price-high-low">Price high-low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>

          {visiblePackages.length ? (
            <>
              <div className="listing-grid">
                {paginatedPackages.map((item) => (
                  <PackageCard item={item} variant="listing" key={item.slug} />
                ))}
              </div>
              {page < totalPages && (
                <button className="load-more" type="button" onClick={() => setPage((current) => current + 1)}>
                  Load more packages
                </button>
              )}
            </>
          ) : (
            <div className="empty-state">
              <h2>No packages found</h2>
              <p>Try adjusting your filters or contact us for a custom package.</p>
              <a href="#/contact">Contact us</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
