import { Clock3, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { address, email, phoneNumber, whatsappNumber } from "../data/travelData";

const officeHours = [
  "Mon-Sat: 9:00 AM - 8:00 PM",
  "Sun: 10:00 AM - 6:00 PM",
];

const socialLinks = [
  { label: "Facebook", href: "", available: false },
  { label: "Instagram", href: "", available: false },
  { label: "YouTube", href: "", available: false },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    userEmail: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const adminEmailLink = useMemo(() => {
    const body = [
      "New Contact Us enquiry",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.userEmail}`,
      `Subject: ${form.subject}`,
      `Message: ${form.message}`,
    ].join("\n");

    return `mailto:${email}?subject=${encodeURIComponent(form.subject || "Website Contact Enquiry")}&body=${encodeURIComponent(body)}`;
  }, [form]);

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.userEmail.includes("@") || !form.message.trim()) {
      return;
    }

    window.open(adminEmailLink, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-slate-50">
      <div className="border-b border-line bg-white px-5 py-12 md:px-[5vw] md:py-16">
        <p className="eyebrow">Get in touch</p>
        <h1 className="font-display text-5xl font-extrabold leading-none text-ink md:text-7xl">
          Contact Us
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Reach out for custom packages, booking support, and destination planning. Our team responds quickly on phone, email, and WhatsApp.
        </p>
      </div>

      <div className="grid gap-8 px-5 py-8 md:px-[5vw] lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="rounded-xl border border-line bg-white p-6 shadow-soft md:p-8">
          {!submitted ? (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-extrabold text-muted">
                  Name
                  <input
                    className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                    value={form.name}
                    onChange={(event) => updateField("name", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold text-muted">
                  Phone
                  <input
                    className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                  Email
                  <input
                    type="email"
                    className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                    value={form.userEmail}
                    onChange={(event) => updateField("userEmail", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                  Subject
                  <input
                    className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                    value={form.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                  Message
                  <textarea
                    rows="6"
                    className="rounded-md border border-line bg-slate-50 px-4 py-3 text-ink outline-none transition focus:border-sky focus:bg-white"
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <Send size={16} /> Submit
              </button>
            </form>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-extrabold text-ink">Message sent</h2>
              <p className="mt-3 text-muted">
                Thank you. Your message has been prepared for the admin email, and our team will get back to you shortly.
              </p>
              <a
                href={adminEmailLink}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sky px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <Mail size={16} /> Open Admin Email
              </a>
            </div>
          )}

          <div className="mt-8 overflow-hidden rounded-xl border border-line">
            <iframe
              title="Ekvira Tour & Travel office location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`}
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <aside className="grid gap-5 self-start">
          <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-extrabold text-ink">Business Details</h2>
            <div className="mt-5 grid gap-4 text-muted">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-brand" />
                <p>{address}</p>
              </div>
              <a className="inline-flex items-center gap-3 font-bold text-ink hover:text-sky" href={`tel:${phoneNumber}`}>
                <Phone className="h-5 w-5 text-brand" /> {phoneNumber}
              </a>
              <a className="inline-flex items-center gap-3 font-bold text-ink hover:text-sky" href={`mailto:${email}`}>
                <Mail className="h-5 w-5 text-brand" /> {email}
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-500 px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Ekvira Travels! I need help with travel planning.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-ink">
              <Clock3 className="h-5 w-5 text-brand" />
              <h2 className="text-2xl font-extrabold">Office Hours</h2>
            </div>
            <ul className="mt-4 grid gap-2 text-muted">
              {officeHours.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-extrabold text-ink">Social Media</h2>
            <div className="mt-4 grid gap-3">
              {socialLinks.map((item) =>
                item.available ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-slate-50 px-4 font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-sky hover:bg-white"
                  >
                    {item.label}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="inline-flex min-h-11 items-center justify-between rounded-md border border-dashed border-line bg-slate-50 px-4 font-extrabold text-muted"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-widest">Coming Soon</span>
                  </div>
                )
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
