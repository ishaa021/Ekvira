export function filterPackages(packages, filters) {
  return packages.filter((item) => {
    const categoryMatch = !filters.category || item.category === filters.category;
    const budgetMatch = filters.budget === "All" || item.budget === filters.budget;
    const destinationMatch = filters.destination === "All" || item.destination === filters.destination;
    const mealsMatch = filters.meals === "All" || item.meals.toLowerCase().includes(filters.meals.toLowerCase());
    const durationMatch =
      filters.duration === "All" ||
      (filters.duration === "Short" && item.durationDays <= 5) ||
      (filters.duration === "Medium" && item.durationDays > 5 && item.durationDays <= 8) ||
      (filters.duration === "Long" && item.durationDays > 8);

    return categoryMatch && budgetMatch && destinationMatch && mealsMatch && durationMatch;
  });
}

export function sortPackages(packages, sortBy) {
  return [...packages].sort((first, second) => {
    if (sortBy === "price-low-high") return first.startingPrice - second.startingPrice;
    if (sortBy === "price-high-low") return second.startingPrice - first.startingPrice;
    if (sortBy === "newest") return new Date(second.createdAt) - new Date(first.createdAt);
    return second.popularity - first.popularity;
  });
}

export function getUniqueValues(packages, key) {
  return ["All", ...new Set(packages.map((item) => item[key]))];
}
