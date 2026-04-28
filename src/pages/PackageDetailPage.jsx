import { Heart, MessageCircle, Phone, Star, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { packages, phoneNumber, whatsappNumber } from "../data/travelData";
import BookingEnquiryModal from "../components/BookingEnquiryModal";

const tabs = ["Overview", "Itinerary", "Inclusions", "Hotels", "Pricing", "FAQs", "Reviews"];

export default function PackageDetailPage({ slug }) {
  const item = packages.find((pkg) => pkg.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [saved, setSaved] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackStatus, setCallbackStatus] = useState("");
  const [booking, setBooking] = useState({ date: "", travellers: "2" });

  useEffect(() => {
    if (!item) return;
    const savedPackages = JSON.parse(window.localStorage.getItem("savedPackages") || "[]");
    setSaved(savedPackages.includes(item.slug));
  }, [item]);

  const whatsappLink = useMemo(() => {
    if (!item) return "#";
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hi! I'm interested in the ${item.name} package. Please share details.`
    )}`;
  }, [item]);

  if (!item) {
    return (
      <section className="detail-page">
        <div className="empty-state">
          <h1>Package not found</h1>
          <p>This package may have moved. Browse all available tours.</p>
          <a href="#/domestic">View packages</a>
        </div>
      </section>
    );
  }

  const toggleSaved = () => {
    const savedPackages = JSON.parse(window.localStorage.getItem("savedPackages") || "[]");
    const nextSaved = savedPackages.includes(item.slug)
      ? savedPackages.filter((current) => current !== item.slug)
      : [...savedPackages, item.slug];

    window.localStorage.setItem("savedPackages", JSON.stringify(nextSaved));
    setSaved(nextSaved.includes(item.slug));
  };

  const submitCallback = (event) => {
    event.preventDefault();

    if (callbackPhone.trim().length < 8) {
      setCallbackStatus("Please enter a valid phone number.");
      return;
    }

    setCallbackStatus("Callback request received. Our team will contact you shortly.");
    setCallbackPhone("");
  };

  return (
    <section className="detail-page">
      <div className="detail-header">
        <p className="breadcrumb">
          <a href="#/">Home</a> &gt; <a href={`#/${item.category.toLowerCase()}`}>{item.category}</a> &gt; {item.name}
        </p>
        <div>
          <p className="eyebrow">{item.destination}</p>
          <h1>{item.name}</h1>
          <div className="detail-meta">
            <span>{item.duration}</span>
            <span>
              <Star size={16} /> {item.rating} ({item.reviews} reviews)
            </span>
            <span>{item.tag}</span>
          </div>
        </div>
        <button className={`save-btn ${saved ? "saved" : ""}`} type="button" onClick={toggleSaved}>
          <Heart size={18} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}
        </button>
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <div className="gallery">
            <button className="gallery-main" type="button" onClick={() => setGalleryOpen(true)}>
              <img src={item.gallery[activeImage]} alt={`${item.name} gallery ${activeImage + 1}`} />
            </button>
            <div className="gallery-thumbs">
              {item.gallery.map((image, index) => (
                <button className={activeImage === index ? "active" : ""} type="button" onClick={() => setActiveImage(index)} key={image}>
                  <img src={image} alt={`${item.name} thumbnail ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="tabs-bar">
            {tabs.map((tab) => (
              <button className={activeTab === tab ? "active" : ""} type="button" onClick={() => setActiveTab(tab)} key={tab}>
                {tab}
              </button>
            ))}
          </div>

          <div className="tab-panel">
            {activeTab === "Overview" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>Overview</h3>
                  <p>{item.overview}</p>
                </section>
                <section className="detail-section">
                  <h3>Highlights</h3>
                <ul className="list-[circle] pl-5">
  {item.highlights.map((highlight) => (
    <li key={highlight}>{highlight}</li>
  ))}
</ul>
                </section>
                <section className="detail-section">
                  <h3>Best Time To Visit</h3>
                  <p>{item.bestTime}</p>
                </section>
              </div>
            )}
            {activeTab === "Itinerary" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>Day-by-day itinerary</h3>
                  <ul>{item.itinerary.map((day) => <li key={day}>{day}</li>)}</ul>
                </section>
              </div>
            )}
            {activeTab === "Inclusions" && (
              <div className="two-col-list detail-content">
                <section className="detail-section">
                  <h3>Included</h3>
              <ul className="list-[circle] pl-5">
  {item.included.map((text) => (
    <li key={text}>{text}</li>
  ))}
</ul>
                </section>
                <section className="detail-section">
                  <h3>Excluded</h3>
                <ul className="list-[circle] pl-5">
  {item.excluded.map((text) => (
    <li key={text}>{text}</li>
  ))}
</ul>
                </section>
              </div>
            )}
            {activeTab === "Hotels" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>Hotels</h3>
             <ul className="list-[circle] pl-5">
  {item.hotels.map((hotel) => (
    <li key={hotel}>{hotel}</li>
  ))}
</ul>
                </section>
              </div>
            )}
            {activeTab === "Pricing" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>Pricing</h3>
                  <ul className="list-[circle] pl-5">{item.pricing.map((price) => <li key={price}>{price}</li>)}</ul>
                  <p className="price-note">Price per person on twin sharing basis. GST extra.</p>
                </section>
              </div>
            )}
            {activeTab === "FAQs" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>FAQs</h3>
                  <div className="faq-list">
                    {item.faqs.map(([question, answer]) => (
                      <details key={question}>
                        <summary>{question}</summary>
                        <p>{answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>
            )}
            {activeTab === "Reviews" && (
              <div className="detail-content">
                <section className="detail-section">
                  <h3>Reviews</h3>
                  <p>Travellers rate this package {item.rating}/5 based on {item.reviews} reviews.</p>
                </section>
              </div>
            )}
          </div>
        </div>

        <aside className="booking-panel">
          <p>Starting from</p>
          <strong>{item.price}</strong>
          <span>{item.duration}</span>
          <label>
            Travel Date
            <input type="date" value={booking.date} onChange={(event) => setBooking({ ...booking, date: event.target.value })} />
          </label>
          <label>
            Travellers
            <select className="search-select" value={booking.travellers} onChange={(event) => setBooking({ ...booking, travellers: event.target.value })}>
              <option value="1">1 Traveller</option>
              <option value="2">2 Travellers</option>
              <option value="4">4 Travellers</option>
              <option value="group">Group 6+</option>
            </select>
          </label>
          
          <button type="button" onClick={() => setBookingOpen(true)}>Book Now</button>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Enquire on WhatsApp
          </a>
          <form onSubmit={submitCallback}>
            <label>
              Request Callback
              <input value={callbackPhone} onChange={(event) => setCallbackPhone(event.target.value)} placeholder="Phone number" />
            </label>
            <button type="submit">
              <Phone size={16} /> Submit
            </button>
            {callbackStatus && <p>{callbackStatus}</p>}
          </form>
          <small>Price per person on twin sharing basis. GST extra.</small>
        </aside>
      </div>

      <BookingEnquiryModal
        item={item}
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultTravellers={booking.travellers}
      />

      {galleryOpen && (
        <div className="image-modal" role="dialog" aria-modal="true" aria-label={`${item.name} expanded image`}>
          <button type="button" onClick={() => setGalleryOpen(false)} aria-label="Close gallery image" className="image-modal-close">×</button>
          <img src={item.gallery[activeImage]} alt={`${item.name} expanded gallery`} />
        </div>
      )}
    </section>
  );
}
