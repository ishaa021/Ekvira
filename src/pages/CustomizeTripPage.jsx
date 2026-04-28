import { CalendarDays, ChevronRight, Mail, MessageCircle, Phone, Sparkles, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { email, phoneNumber, whatsappNumber } from "../data/travelData";

const destinationSuggestions = ["Goa", "Kerala", "Kashmir", "Dubai", "Bali", "Thailand", "Europe", "Char Dham"];
const purposes = ["Leisure", "Honeymoon", "Family", "Adventure", "Pilgrimage", "Corporate"];
const hotelCategories = ["Budget (2-star)", "Standard (3-star)", "Deluxe (4-star)", "Luxury (5-star)"];
const mealPreferences = ["No meals", "Breakfast only", "Breakfast + Dinner", "All meals"];
const transportOptions = ["No transport", "Only transfers", "Full cab throughout", "Flight needed"];
const contactMethods = ["Call", "WhatsApp", "Email"];
const callTimes = ["Morning", "Afternoon", "Evening"];

function addDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function getNightCount(start, end) {
  if (!start || !end) return 0;
  const diff = new Date(end) - new Date(start);
  return diff > 0 ? Math.round(diff / (1000 * 60 * 60 * 24)) : 0;
}

export default function CustomizeTripPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    destination: "",
    tripType: "Domestic",
    purpose: "Leisure",
    departureDate: addDays(3),
    returnDate: addDays(6),
    adults: 2,
    children: 0,
    childAges: [],
    seniors: 0,
    hotelCategory: "Standard (3-star)",
    mealPreference: "Breakfast only",
    transport: "Only transfers",
    budgetPerPerson: "",
    specialRequests: "",
    fullName: "",
    phone: "",
    userEmail: "",
    contactMethod: "WhatsApp",
    bestTimeToCall: "Afternoon",
  });

  const nights = useMemo(
    () => getNightCount(form.departureDate, form.returnDate),
    [form.departureDate, form.returnDate]
  );

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const updateChildren = (value) => {
    const count = Number(value);
    setForm((current) => ({
      ...current,
      children: count,
      childAges: Array.from({ length: count }, (_, index) => current.childAges[index] || ""),
    }));
  };

  const validateStep = () => {
    if (step === 1) return form.destination.trim().length > 1;
    if (step === 2) return getNightCount(form.departureDate, form.returnDate) > 0;
    if (step === 3) return true;
    return form.fullName.trim() && form.phone.trim() && form.userEmail.includes("@");
  };

  const nextStep = () => {
    if (validateStep()) setStep((current) => Math.min(4, current + 1));
  };

  const prevStep = () => setStep((current) => Math.max(1, current - 1));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateStep()) return;

    const summary = [
      `New custom trip enquiry`,
      `Name: ${form.fullName}`,
      `Destination: ${form.destination}`,
      `Trip type: ${form.tripType}`,
      `Purpose: ${form.purpose}`,
      `Dates: ${form.departureDate} to ${form.returnDate} (${nights} nights)`,
      `Travellers: ${form.adults} adults, ${form.children} children, ${form.seniors} seniors`,
      `Hotel: ${form.hotelCategory}`,
      `Meals: ${form.mealPreference}`,
      `Transport: ${form.transport}`,
      `Budget pp: ${form.budgetPerPerson || "Not specified"}`,
      `Contact via: ${form.contactMethod}`,
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
    window.open(
      `mailto:${email}?subject=${encodeURIComponent(`Custom Trip Lead - ${form.fullName}`)}&body=${encodeURIComponent(summary)}`,
      "_blank"
    );
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-slate-50">
      <div className="border-b border-line bg-white px-5 py-12 md:px-[5vw] md:py-16">
        <p className="eyebrow">Core feature</p>
        <h1 className="font-display text-5xl font-extrabold leading-none text-ink md:text-7xl">
          Customize Your Trip
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Build a guided travel request and our team will follow up with a custom quote tailored to your
          destination, dates, group size, and preferences.
        </p>
      </div>

      <div className="grid gap-8 px-5 py-8 md:px-[5vw] lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-extrabold text-ink">Enquiry Steps</h2>
          <div className="mt-5 grid gap-3">
            {[
              "Destination & Type",
              "Dates & Group",
              "Preferences & Budget",
              "Contact Info",
            ].map((label, index) => {
              const itemStep = index + 1;
              return (
                <button
                  type="button"
                  key={label}
                  onClick={() => setStep(itemStep)}
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition ${
                    step === itemStep ? "border-brand bg-brand text-white shadow-travel" : "border-line bg-slate-50 text-ink hover:border-sky hover:bg-white"
                  }`}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold ${step === itemStep ? "bg-white/20" : "bg-white"}`}>
                    {itemStep}
                  </span>
                  <span className="font-extrabold">{label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="rounded-lg border border-line bg-white p-6 shadow-soft md:p-8">
          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
              <Sparkles className="mx-auto h-10 w-10 text-brand" />
              <h2 className="mt-4 text-3xl font-extrabold text-ink">Thank you!</h2>
              <p className="mt-3 text-lg text-muted">
                Our team will contact you within 2 hours.
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-500 px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ${form.fullName}, your custom trip request for ${form.destination} has been received by Ekvira Tour & Travel.`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} /> WhatsApp Confirmation
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sky px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                  href={`mailto:${form.userEmail}?subject=${encodeURIComponent("Your custom trip request is received")}&body=${encodeURIComponent(`Hi ${form.fullName}, thank you for submitting your travel enquiry. Our team will contact you within 2 hours.`)}`}
                >
                  <Mail size={18} /> Email Confirmation
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-widest text-sun">Step {step} of 4</p>
                  <h2 className="mt-2 text-2xl font-extrabold text-ink">
                    {step === 1 && "Destination & Travel Type"}
                    {step === 2 && "Travel Dates & Group Details"}
                    {step === 3 && "Preferences & Budget"}
                    {step === 4 && "Contact Info"}
                  </h2>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-extrabold text-muted">
                  {nights > 0 ? `${nights} nights` : "Choose dates"}
                </div>
              </div>

              {step === 1 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                    Destination
                    <input
                      list="custom-destinations"
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.destination}
                      onChange={(event) => updateField("destination", event.target.value)}
                      placeholder="Where do you want to travel?"
                    />
                    <datalist id="custom-destinations">
                      {destinationSuggestions.map((item) => (
                        <option value={item} key={item} />
                      ))}
                    </datalist>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Trip Type
                    <select
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.tripType}
                      onChange={(event) => updateField("tripType", event.target.value)}
                    >
                      <option>Domestic</option>
                      <option>International</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Purpose
                    <select
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.purpose}
                      onChange={(event) => updateField("purpose", event.target.value)}
                    >
                      {purposes.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </label>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Departure Date
                    <input
                      type="date"
                      min={addDays(3)}
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.departureDate}
                      onChange={(event) => updateField("departureDate", event.target.value)}
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Return Date
                    <input
                      type="date"
                      min={form.departureDate || addDays(4)}
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.returnDate}
                      onChange={(event) => updateField("returnDate", event.target.value)}
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Adults
                    <input
                      type="number"
                      min="1"
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.adults}
                      onChange={(event) => updateField("adults", Number(event.target.value))}
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Children
                    <input
                      type="number"
                      min="0"
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.children}
                      onChange={(event) => updateChildren(event.target.value)}
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Senior Citizens
                    <input
                      type="number"
                      min="0"
                      className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.seniors}
                      onChange={(event) => updateField("seniors", Number(event.target.value))}
                    />
                  </label>
                  <div className="rounded-lg border border-dashed border-line bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-muted">
                      <CalendarDays size={16} /> Total nights
                    </div>
                    <p className="mt-2 text-3xl font-extrabold text-ink">{nights}</p>
                  </div>
                  {form.children > 0 && (
                    <div className="grid gap-3 md:col-span-2">
                      <p className="text-sm font-extrabold text-muted">Child Ages</p>
                      <div className="grid gap-3 md:grid-cols-3">
                        {form.childAges.map((age, index) => (
                          <input
                            key={index}
                            type="number"
                            min="0"
                            max="17"
                            placeholder={`Child ${index + 1} age`}
                            className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white"
                            value={age}
                            onChange={(event) => {
                              const nextAges = [...form.childAges];
                              nextAges[index] = event.target.value;
                              updateField("childAges", nextAges);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Hotel Category
                    <select className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.hotelCategory} onChange={(event) => updateField("hotelCategory", event.target.value)}>
                      {hotelCategories.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Meal Preference
                    <select className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.mealPreference} onChange={(event) => updateField("mealPreference", event.target.value)}>
                      {mealPreferences.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Transport
                    <select className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.transport} onChange={(event) => updateField("transport", event.target.value)}>
                      {transportOptions.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Budget Per Person
                    <input className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.budgetPerPerson} onChange={(event) => updateField("budgetPerPerson", event.target.value)} placeholder="₹25,000" />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                    Special Requests
                    <textarea
                      rows="5"
                      className="rounded-md border border-line bg-slate-50 px-4 py-3 text-ink outline-none transition focus:border-sky focus:bg-white"
                      value={form.specialRequests}
                      onChange={(event) => updateField("specialRequests", event.target.value)}
                      placeholder="Honeymoon decor, vegetarian food, wheelchair access, room preference..."
                    />
                  </label>
                </div>
              )}

              {step === 4 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                    Full Name
                    <input className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Phone Number
                    <input className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Email
                    <input type="email" className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.userEmail} onChange={(event) => updateField("userEmail", event.target.value)} />
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Preferred Contact Method
                    <select className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.contactMethod} onChange={(event) => updateField("contactMethod", event.target.value)}>
                      {contactMethods.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-extrabold text-muted">
                    Best Time To Call
                    <select className="min-h-12 rounded-md border border-line bg-slate-50 px-4 text-ink outline-none transition focus:border-sky focus:bg-white" value={form.bestTimeToCall} onChange={(event) => updateField("bestTimeToCall", event.target.value)}>
                      {callTimes.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <div className="rounded-lg border border-line bg-slate-50 p-4 md:col-span-2">
                    <p className="text-sm font-extrabold text-muted">Submission behavior</p>
                    <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
                      <li>Agency lead notification goes to WhatsApp and email.</li>
                      <li>User confirmation actions are prepared for WhatsApp and email.</li>
                      <li>For fully automatic delivery, a backend service or API integration is still needed.</li>
                    </ul>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-line pt-5 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-5 font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-sky"
                    >
                      Back
                    </button>
                  )}
                </div>
                <div className="flex gap-3">
                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sky px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                    >
                      Continue <ChevronRight size={18} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
                    >
                      <Users size={18} /> Submit Enquiry
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}

          <div className="mt-8 grid gap-4 rounded-xl bg-slate-900 p-5 text-white md:grid-cols-3">
            <div className="rounded-lg bg-white/10 p-4 transition hover:-translate-y-1 hover:bg-white/15">
              <Phone className="h-5 w-5 text-sun" />
              <p className="mt-3 font-extrabold">Call us</p>
              <a className="mt-1 block text-white/80" href={`tel:${phoneNumber}`}>{phoneNumber}</a>
            </div>
            <div className="rounded-lg bg-white/10 p-4 transition hover:-translate-y-1 hover:bg-white/15">
              <MessageCircle className="h-5 w-5 text-sun" />
              <p className="mt-3 font-extrabold">WhatsApp</p>
              <a className="mt-1 block text-white/80" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">Quick reply support</a>
            </div>
            <div className="rounded-lg bg-white/10 p-4 transition hover:-translate-y-1 hover:bg-white/15">
              <Mail className="h-5 w-5 text-sun" />
              <p className="mt-3 font-extrabold">Email</p>
              <a className="mt-1 block text-white/80" href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
