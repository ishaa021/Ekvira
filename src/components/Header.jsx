import { Menu, Plane } from "lucide-react";
import { useState } from "react";

const desktopLinks = [
  ["Home", "#/"],
  ["Domestic", "#/domestic"],
  ["International", "#/international"],
  ["Gallery", "#/gallery"],
  ["Customize Trip", "#/customize"],
  ["Contact", "#/contact"],
];

const mobileLinks = [
  ["Home", "#/"],
  ["Domestic", "#/domestic"],
  ["International", "#/international"],
  ["Gallery", "#/gallery"],
  ["Customize Trip", "#/customize"],
  ["Contact", "#/contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const renderLink = ([label, href]) => (
    <a onClick={() => setMenuOpen(false)} href={href} key={label}>
      {label}
    </a>
  );

  return (
    <header className={`nav ${menuOpen ? "menu-open" : ""}`}>
      <a className="brand" href="#home" aria-label="Ekvira Tour & Travel home">
        <span className="brand-mark">
          <Plane size={18} />
        </span>
<span className="flex flex-col leading-tight">
  <span className="text-3xl font-extrabold bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
    Ekvira
  </span>
  <small className="text-sm text-gray-500 font-medium">
    Ambernath's favourite Travel Agency
  </small>
</span>
      </a>
      <nav className="nav-links"  aria-label="Primary navigation" >
        {desktopLinks.map(renderLink)}
      </nav>
      <a className="quote-btn" href="#/customize">
        Get a Quote
      </a>
      <button
        className="menu-btn"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <Menu size={22} />
      </button>
      <nav className="mobile-links" aria-label="Mobile navigation">
        {mobileLinks.map(renderLink)}
      </nav>
    </header>
  );
}
