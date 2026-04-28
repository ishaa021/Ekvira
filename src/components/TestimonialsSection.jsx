import { useState } from "react";
import { reviews } from "../data/travelData";

export default function TestimonialsSection() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const visibleReviews = [
    reviews[reviewIndex],
    reviews[(reviewIndex + 1) % reviews.length],
    reviews[(reviewIndex + 2) % reviews.length],
  ];

  return (
    <section className="section reviews" id="reviews">
      <div className="section-head">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h2>Stories from happy travellers</h2>
        </div>
      </div>
      <div className="review-grid">
        {visibleReviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="avatar">{review.name.charAt(0)}</div>
            <div>
              <h3>{review.name}</h3>
              <span>{review.trip}</span>
            </div>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
      <div className="review-controls">
        <button
          type="button"
          onClick={() => setReviewIndex((current) => (current + reviews.length - 1) % reviews.length)}
          aria-label="Previous testimonial"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => setReviewIndex((current) => (current + 1) % reviews.length)}
          aria-label="Next testimonial"
        >
          →
        </button>
        <a href="#reviews">Full testimonials</a>
      </div>
    </section>
  );
}
