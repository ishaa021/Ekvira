import { CheckCircle2, Clock3, Star, Utensils } from "lucide-react";
import { useState } from "react";
import BookingEnquiryModal from "./BookingEnquiryModal";

export default function PackageCard({ item, variant = "grid" }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const whatsappLink = `https://wa.me/917669547673?text=${encodeURIComponent(
    `Hi! I'm interested in the ${item.name} package. Please share details.`
  )}`;
  const isListing = variant === "listing";

  return (
    <article className={`${isListing ? "listing-card" : "package-card"} ${item.topPick ? "top-pick" : ""} ${!isListing ? "flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-xl" : ""}`}>
      {!isListing ? (
        <>
          <div className="relative">
            <img
              src={item.image}
              alt={`${item.name} package`}
              loading="lazy"
              className="block h-64 w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
              <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-sm">
                {item.destination}
              </span>
              {item.topPick && (
                <span className="rounded-full bg-sun px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-sm">
                  Top Pick
                </span>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">{item.category}</p>
              <h3 className="mt-2 text-[30px] font-extrabold leading-[1.05]">{item.name}</h3>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-4 p-4 md:p-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge">{item.tag}</span>
                <span className="badge soft-badge">{item.bestTime}</span>
              </div>
              <p className="text-sm font-bold text-muted">{item.duration}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-slate-50/80 p-4 text-sm text-muted">
              <span className="flex items-center gap-2 font-bold">
                <Utensils size={16} className="text-brand" /> {item.meals}
              </span>
              <span className="flex items-center gap-2 font-bold">
                <Star size={16} className="text-brand" /> {item.rating} ({item.reviews})
              </span>
              <span className="flex items-center gap-2 font-bold">
                <Clock3 size={16} className="text-brand" /> {item.durationDays} day trip
              </span>
              <span className="flex items-center gap-2 font-bold">
                <CheckCircle2 size={16} className="text-brand" /> From ₹{item.startingPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <ul className="grid gap-2.5 rounded-2xl bg-[#f8fbfa] p-4 text-sm leading-6 text-muted">
              {item.highlights.slice(0, 2).map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-dashed border-line bg-gradient-to-r from-slate-50 to-white p-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted">Starting budget</p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <strong className="text-[32px] font-extrabold leading-none text-brand">{item.price}</strong>
              </div>
            </div>

            <div className="mt-auto grid gap-2 sm:grid-cols-2">
              <a href={`#/package/${item.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-4 font-extrabold text-white transition hover:-translate-y-0.5">
                View Details
              </a>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                onClick={() => setBookingOpen(true)}
              >
                Book Now
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-link sm:col-span-2"
              >
                Enquire
              </a>
            </div>
          </div>
        </>
      ) : (
        <>
          <img src={item.image} alt={`${item.name} package`} loading="lazy" />
          <div className="listing-body">
            <div className="badge-row">
              <span className="badge">{item.category}</span>
              <span className="badge soft-badge">{item.tag}</span>
            </div>
            <h3>{item.name}</h3>
            <ul className="highlights-list">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="package-meta">
              <span>
                <Clock3 size={16} /> {item.duration}
              </span>
              <span>
                <Utensils size={16} /> {item.meals}
              </span>
              <span>
                <Star size={16} /> {item.rating} ({item.reviews})
              </span>
              <span>
                <CheckCircle2 size={16} /> {item.inclusions.slice(0, 3).join(", ")}
              </span>
            </div>
            <div className="package-bottom">
              <strong>{item.price}</strong>
              <div className="package-actions">
                <a href={`#/package/${item.slug}`}>View Details</a>
                <button type="button" className="book-now-btn" onClick={() => setBookingOpen(true)}>
                  Book Now
                </button>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="whatsapp-link">
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </>
      )}
      <BookingEnquiryModal
        item={item}
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </article>
  );
}
