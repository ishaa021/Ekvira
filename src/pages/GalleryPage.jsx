import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useMemo, useState } from "react";
import { galleryItems, galleryVideos } from "../data/travelData";

export default function GalleryPage() {
  const [destinationFilter, setDestinationFilter] = useState("All");
  const [tripTypeFilter, setTripTypeFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const destinations = useMemo(
    () => ["All", ...new Set(galleryItems.map((item) => item.destination))],
    []
  );
  const tripTypes = useMemo(
    () => ["All", ...new Set(galleryItems.map((item) => item.tripType))],
    []
  );

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const matchesDestination =
        destinationFilter === "All" || item.destination === destinationFilter;
      const matchesTripType =
        tripTypeFilter === "All" || item.tripType === tripTypeFilter;
      return matchesDestination && matchesTripType;
    });
  }, [destinationFilter, tripTypeFilter]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  const goPrev = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + filteredItems.length - 1) % filteredItems.length
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % filteredItems.length
    );
  };

  return (
    <section className="min-h-screen bg-slate-50">
      <div className="border-b border-line bg-white px-5 py-12 md:px-[5vw] md:py-16">
        <p className="eyebrow">Past trips</p>
        <h1 className="font-display text-5xl font-extrabold leading-none text-ink md:text-7xl">
          Gallery
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Browse trip memories, destination highlights, and travel moments from domestic and international tours planned by Ekvira Tour & Travel.
        </p>
      </div>

      <div className="px-5 py-8 md:px-[5vw]">
        <div className="grid gap-4 rounded-xl border border-line bg-white p-5 shadow-soft md:grid-cols-2 lg:grid-cols-4">
          <label className="grid gap-2 text-sm font-extrabold text-muted">
            Destination
            <select
              className="gallery-filter-select min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
              value={destinationFilter}
              onChange={(event) => setDestinationFilter(event.target.value)}
            >
              {destinations.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-extrabold text-muted">
            Trip Type
            <select
              className="gallery-filter-select min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
              value={tripTypeFilter}
              onChange={(event) => setTripTypeFilter(event.target.value)}
            >
              {tripTypes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <div className="flex items-end text-sm font-extrabold text-muted md:col-span-2">
            {filteredItems.length} photo{filteredItems.length !== 1 ? "s" : ""} available
          </div>
        </div>

        <div className="gallery-masonry mt-8 columns-1 gap-5 md:columns-2 xl:columns-3">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-xl border border-line bg-white text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-travel"
            >
              <img
                src={item.image}
                alt={`${item.destination} trip`}
                className="h-auto w-full object-cover"
              />
              <div className="grid gap-1 p-4">
                <p className="text-lg font-extrabold text-ink">{item.destination}</p>
                <p className="text-sm font-bold text-muted">
                  {item.tripType} | {item.date}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12">
          <div className="mb-6">
            <p className="eyebrow">Video moments</p>
            <h2 className="font-display text-4xl font-extrabold leading-none text-ink">
              Travel Reels & Highlights
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {galleryVideos.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-travel"
              >
                <div className="aspect-video">
                  <iframe
                    title={video.title}
                    src={video.embedUrl}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center gap-2 p-4 text-ink">
                  <Play className="h-5 w-5 text-brand" />
                  <p className="font-extrabold">{video.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {activeItem && (
        <div className="image-modal" role="dialog" aria-modal="true" aria-label={`${activeItem.destination} full screen image`}>
          <button type="button" onClick={() => setActiveIndex(null)} aria-label="Close gallery lightbox" className="image-modal-close">
            <X />
          </button>
          <div className="relative flex w-full max-w-6xl items-center justify-center gap-4 px-4">
            <button
              type="button"
              onClick={goPrev}
              className="image-modal-nav rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
            <div className="max-w-5xl">
              <img
                src={activeItem.image}
                alt={`${activeItem.destination} full screen`}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
              <div className="mt-4 text-center text-white">
                <p className="text-2xl font-extrabold">{activeItem.destination}</p>
                <p className="mt-1 text-sm font-bold text-white/70">
                  {activeItem.tripType} | {activeItem.date}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={goNext}
              className="image-modal-nav rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
