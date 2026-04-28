import { Camera, Globe, Mail, MapPin, MessageCircle, Phone, Plane } from "lucide-react";
import { address, email, phoneNumber, whatsappNumber } from "../data/travelData";

export default function Footer() {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Ekvira Travels! I need help with travel planning."
  )}`;

  return (
    <footer className="footer" id="contact">
      <div>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <Plane size={18} />
          </span>
          <span>
            Ekvira
            <small>Tour & Travel</small>
          </span>
        </a>
        <p>Custom domestic, international, honeymoon, family, group, and adventure tours.</p>
      </div>
      <div>
        <h3>Contact</h3>
        <p>
          <MapPin size={16} /> {address}
        </p>
        <p>
          <Phone size={16} /> {phoneNumber}
        </p>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="footer-whatsapp">
          <MessageCircle size={16} /> Chat on WhatsApp
        </a>
        <p>
          <Mail size={16} /> {email}
        </p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <a href="#/domestic">Packages</a>
        <a href="#/gallery">Gallery</a>
        <a href="#/customize">Customize Trip</a>
        <a href="#/contact">Contact Us</a>
        <a href="https://share.google/zqdzWDhULA4HqrVC2" target="_blank" rel="noreferrer">
          Location
        </a>
      </div>
      <div>
        <h3>Social</h3>
        <div className="socials">
          <a href="#home" aria-label="Instagram">
            <Camera size={18} />
          </a>
          <a href="#home" aria-label="Facebook">
            <Globe size={18} />
          </a>
          <a href={`mailto:${email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
