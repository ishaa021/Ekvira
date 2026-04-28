import { useMemo, useState } from "react";
import CtaBand from "../components/CtaBand";
import DestinationsSection from "../components/DestinationsSection";
import HeroSection from "../components/HeroSection";
import NewsletterSection from "../components/NewsletterSection";
import PackagesSection from "../components/PackagesSection";
import ProcessSection from "../components/ProcessSection";
import TestimonialsSection from "../components/TestimonialsSection";
import TrustStrip from "../components/TrustStrip";
import { packages } from "../data/travelData";

const initialFilters = {
  activeFilter: "All",
  destinationQuery: "",
  travelDate: "",
  travellers: "2",
  budget: "Any Budget",
  searchNote: "",
};

export default function HomePage() {
  const [filters, setFilters] = useState(initialFilters);

  const filteredPackages = useMemo(() => {
    const query = filters.destinationQuery.trim().toLowerCase();

    return packages.filter((item) => {
      const matchesType =
        filters.activeFilter === "All" ||
        item.category === filters.activeFilter ||
        item.type === filters.activeFilter ||
        item.tag === filters.activeFilter ||
        (filters.activeFilter === "Adventure" && ["Kashmir Scenic Escape", "Char Dham Yatra"].includes(item.name));
      const matchesQuery = !query || item.name.toLowerCase().includes(query) || item.destination.toLowerCase().includes(query);
      const matchesBudget = filters.budget === "Any Budget" || item.budget === filters.budget;

      return matchesType && matchesQuery && matchesBudget;
    });
  }, [filters.activeFilter, filters.budget, filters.destinationQuery]);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const handleSearch = (event) => {
    event.preventDefault();

    const count = filteredPackages.length;
    updateFilter(
      "searchNote",
      count
        ? `${count} matching package${count > 1 ? "s" : ""} found. Showing best matches below.`
        : "No exact match yet. Send us the request and we will customize it."
    );
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const allPackagesHref =
    filters.activeFilter === "International" ? "#/international" : "#/domestic";

  return (
    <>
      <HeroSection filters={filters} onFilterChange={updateFilter} onSearch={handleSearch} />
      <TrustStrip />
      <DestinationsSection />
      <PackagesSection
        packages={filteredPackages}
        fallbackPackages={packages}
        searchNote={filters.searchNote}
        allPackagesHref={allPackagesHref}
      />
      <ProcessSection />
      <TestimonialsSection />
      <NewsletterSection />
      <CtaBand />
    </>
  );
}
