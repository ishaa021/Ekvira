import { useEffect, useState } from "react";
import { promoMessages } from "../data/travelData";

export default function PromoBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isVisible) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % promoMessages.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="promo">
      <span>Deal Alert</span>
      <strong>{promoMessages[activeIndex]}</strong>
      <button type="button" onClick={() => setIsVisible(false)} aria-label="Dismiss promo bar">
        ×
      </button>
    </div>
  );
}
