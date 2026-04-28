import { CheckCircle2, CreditCard, Mail, MessageCircle, Phone, Receipt, Send, Smartphone, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { email, whatsappNumber } from "../data/travelData";

function getTomorrowPlusThree() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().slice(0, 10);
}

function createBookingId(item) {
  const prefix = item.slug.slice(0, 3).toUpperCase();
  const stamp = Date.now().toString().slice(-6);
  return `EKV-${prefix}-${stamp}`;
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.getElementById("razorpay-checkout-js");
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function BookingEnquiryModal({ item, isOpen, onClose, defaultTravellers = "2" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    userEmail: "",
    travelDate: getTomorrowPlusThree(),
    travellers: defaultTravellers,
    specialRequests: "",
  });
  const [phase, setPhase] = useState("enquiry");
  const [gateway, setGateway] = useState("Razorpay");
  const [processing, setProcessing] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setPhase("enquiry");
    setProcessing(false);
    setPaymentStatus("");
    setFormError("");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  const travellerCount = Number.parseInt(form.travellers, 10) || 1;
  const totalAmount = item.startingPrice * travellerCount;
  const advancePercentage = 0.25;
  const advanceAmount = Math.round(totalAmount * advancePercentage);
  const balanceAmount = totalAmount - advanceAmount;
  const dueDate = useMemo(() => {
    const travelDate = new Date(form.travelDate || getTomorrowPlusThree());
    travelDate.setDate(travelDate.getDate() - 7);
    return travelDate.toISOString().slice(0, 10);
  }, [form.travelDate]);

  const adminMessage = useMemo(() => {
    return [
      "New booking enquiry / payment request",
      `Package: ${item.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.userEmail}`,
      `Travel date: ${form.travelDate}`,
      `Travellers: ${form.travellers}`,
      `Special requests: ${form.specialRequests || "None"}`,
      `Advance due now: ₹${advanceAmount}`,
      `Balance due 7 days before travel: ₹${balanceAmount}`,
      bookingId ? `Booking ID: ${bookingId}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [advanceAmount, balanceAmount, bookingId, form, item.name]);

  const customerMessage = useMemo(() => {
    return [
      `Hi ${form.name || "traveller"}, your booking request for ${item.name} has been received by Ekvira Tour & Travel.`,
      bookingId ? `Booking ID: ${bookingId}.` : "",
      `Advance payment: ₹${advanceAmount}.`,
      `Balance due by ${dueDate}.`,
    ]
      .filter(Boolean)
      .join(" ");
  }, [advanceAmount, bookingId, dueDate, form.name, item.name]);

  const adminWhatsAppLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(adminMessage)}`;
  const adminEmailLink = `mailto:${email}?subject=${encodeURIComponent(`Booking Enquiry - ${item.name}`)}&body=${encodeURIComponent(adminMessage)}`;
  const customerWhatsAppLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customerMessage)}`;
  const customerEmailLink = `mailto:${form.userEmail}?subject=${encodeURIComponent(`Booking Confirmation - ${item.name}`)}&body=${encodeURIComponent(customerMessage)}`;

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (formError) {
      setFormError("");
    }
  };

  const validForm = form.name.trim() && form.phone.trim() && form.userEmail.includes("@");

  const handlePhaseOneSubmit = (event) => {
    event.preventDefault();
    if (!validForm) {
      setFormError("Please enter your full name, phone number, and a valid email address to continue.");
      return;
    }
    setBookingId(createBookingId(item));
    setPhase("payment");
  };

  const completePayment = () => {
    window.open(adminWhatsAppLink, "_blank", "noopener,noreferrer");
    window.open(adminEmailLink, "_blank");
    window.open(customerEmailLink, "_blank");
    setPhase("confirmed");
    setProcessing(false);
  };

  const handleRazorpay = async () => {
    setProcessing(true);
    setPaymentStatus("");
    const scriptLoaded = await loadRazorpayScript();
    const key = import.meta.env.VITE_RAZORPAY_KEY_ID;

    if (!scriptLoaded || !key || !window.Razorpay) {
      setPaymentStatus("Razorpay key is not configured yet. Simulating successful payment for Phase 2 UI.");
      completePayment();
      return;
    }

    const options = {
      key,
      amount: advanceAmount * 100,
      currency: "INR",
      name: "Ekvira Tour & Travel",
      description: `Advance payment for ${item.name}`,
      prefill: {
        name: form.name,
        email: form.userEmail,
        contact: form.phone,
      },
      notes: {
        package: item.name,
        bookingId,
      },
      handler: () => {
        setPaymentStatus("Advance payment received successfully.");
        completePayment();
      },
      modal: {
        ondismiss: () => {
          setProcessing(false);
        },
      },
      theme: {
        color: "#087f5b",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const handlePhonePe = () => {
    setProcessing(true);
    setPaymentStatus("PhonePe gateway placeholder ready. Simulating successful payment until live integration is added.");
    completePayment();
  };

  const handlePayAdvance = async () => {
    if (gateway === "Razorpay") {
      await handleRazorpay();
      return;
    }
    handlePhonePe();
  };

  const handleClose = () => {
    setPhase("enquiry");
    setBookingId("");
    setPaymentStatus("");
    setProcessing(false);
    setFormError("");
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="booking-modal" role="dialog" aria-modal="true" aria-label={`Booking enquiry for ${item.name}`}>
      <div className="booking-modal-shell">
        <div className="booking-modal-header">
          <div className="space-y-3">
            <p className="eyebrow mb-0">{phase === "enquiry" ? "Phase 1 Booking Flow" : "Phase 2 Payment Flow"}</p>
            <h2 className="booking-modal-title">
              {phase === "confirmed" ? "Booking Confirmed" : `Book ${item.name}`}
            </h2>
            {phase !== "confirmed" && (
              <p className="booking-modal-copy">
                Share your trip details first, then continue with advance payment and instant confirmation.
              </p>
            )}
          </div>
          <div className="booking-modal-side">
            <div className="booking-progress">
              <span className={`booking-progress-step ${phase === "enquiry" ? "active" : phase !== "enquiry" ? "done" : ""}`}>Enquiry</span>
              <span className={`booking-progress-step ${phase === "payment" ? "active" : phase === "confirmed" ? "done" : ""}`}>Payment</span>
              <span className={`booking-progress-step ${phase === "confirmed" ? "active" : ""}`}>Confirmed</span>
            </div>
            <button type="button" className="booking-modal-close" onClick={handleClose} aria-label="Close enquiry form">
              <X size={18} />
            </button>
          </div>
        </div>

        {phase === "enquiry" && (
          <form className="grid gap-5 px-6 py-6 md:px-8 md:py-7" onSubmit={handlePhaseOneSubmit}>
            <div className="booking-modal-summary">
              <div>
                <p className="booking-kicker">Package selected</p>
                <strong>{item.name}</strong>
              </div>
              <div>
                <p className="booking-kicker">Starting budget</p>
                <strong>{item.price}</strong>
              </div>
              <div>
                <p className="booking-kicker">Duration</p>
                <strong>{item.duration}</strong>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-extrabold text-muted">
                Full Name
                <input
                  className="booking-field"
                  required
                  value={form.name}
                  onChange={(event) => handleChange("name", event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold text-muted">
                Phone Number
                <input
                  className="booking-field"
                  required
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                Email
                <input
                  type="email"
                  className="booking-field"
                  required
                  value={form.userEmail}
                  onChange={(event) => handleChange("userEmail", event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold text-muted">
                Travel Date
                <input
                  type="date"
                  min={getTomorrowPlusThree()}
                  className="booking-field"
                  value={form.travelDate}
                  onChange={(event) => handleChange("travelDate", event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold text-muted">
                No. of Travellers
                <select
                  className="booking-field"
                  value={form.travellers}
                  onChange={(event) => handleChange("travellers", event.target.value)}
                >
                  <option value="1">1 Traveller</option>
                  <option value="2">2 Travellers</option>
                  <option value="4">4 Travellers</option>
                  <option value="6">6 Travellers</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-extrabold text-muted md:col-span-2">
                Special Requests
                <textarea
                  rows="4"
                  className="booking-field min-h-[140px] resize-none py-3"
                  placeholder="Room preference, meals, airport pickup, honeymoon decor..."
                  value={form.specialRequests}
                  onChange={(event) => handleChange("specialRequests", event.target.value)}
                />
              </label>
            </div>

            <div className="booking-note-card">
              <p className="booking-kicker">How this works</p>
              <p>
                We capture your enquiry first, then continue to Phase 2 for a 25% advance payment. The balance stays due 7 days before travel.
              </p>
            </div>

            {formError && (
              <div className="booking-form-error" role="alert">
                {formError}
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-line pt-5 md:flex-row md:items-center md:justify-between">
              <div className="text-sm leading-6 text-muted">
                Advance in Phase 2: <strong className="text-ink">25% now</strong>, with the remaining balance payable before departure.
              </div>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <Send size={16} /> Continue to Payment
              </button>
            </div>
          </form>
        )}

        {phase === "payment" && (
          <div className="grid gap-5 px-6 py-6 md:px-8 md:py-7">
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-line bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-brand">
                  <Receipt size={18} />
                  <p className="font-extrabold">Payment Summary</p>
                </div>
                <div className="mt-4 grid gap-3 text-sm text-muted">
                  <div className="flex justify-between gap-4">
                    <span>Package</span>
                    <strong className="text-ink">{item.name}</strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Booking ID</span>
                    <strong className="text-ink">{bookingId}</strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Travellers</span>
                    <strong className="text-ink">{travellerCount}</strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Total trip cost</span>
                    <strong className="text-ink">₹{totalAmount.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Advance due now (25%)</span>
                    <strong className="text-brand">₹{advanceAmount.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Balance due by {dueDate}</span>
                    <strong className="text-ink">₹{balanceAmount.toLocaleString("en-IN")}</strong>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Payment receipt will be sent by email and WhatsApp after advance payment. Booking confirmation includes a booking ID.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
                <p className="text-sm font-extrabold uppercase tracking-widest text-sun">Choose Gateway</p>
                <div className="mt-4 grid gap-3">
                  <button
                    type="button"
                    onClick={() => setGateway("Razorpay")}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left font-extrabold transition ${
                      gateway === "Razorpay" ? "border-brand bg-brand text-white" : "border-line hover:border-sky"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <CreditCard size={18} /> Razorpay
                    </span>
                    {gateway === "Razorpay" && <CheckCircle2 size={18} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGateway("PhonePe")}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left font-extrabold transition ${
                      gateway === "PhonePe" ? "border-brand bg-brand text-white" : "border-line hover:border-sky"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Smartphone size={18} /> PhonePe
                    </span>
                    {gateway === "PhonePe" && <CheckCircle2 size={18} />}
                  </button>
                </div>

                <button
                  type="button"
                  disabled={processing}
                  onClick={handlePayAdvance}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CreditCard size={16} /> {processing ? "Processing..." : `Pay ₹${advanceAmount.toLocaleString("en-IN")}`}
                </button>

                {paymentStatus && (
                  <p className="mt-3 text-sm leading-6 text-muted">{paymentStatus}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {phase === "confirmed" && (
          <div className="grid gap-5 px-6 py-6 md:px-8 md:py-7">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h3 className="text-xl font-extrabold text-ink">Booking Confirmed</h3>
              <p className="mt-2 text-muted">
                Advance payment is marked received for this booking. The balance is due 7 days before travel.
              </p>
            </div>

            <div className="grid gap-4 rounded-2xl border border-line bg-slate-50 p-5 md:grid-cols-2">
              <div>
                <p className="text-sm font-extrabold text-muted">Booking ID</p>
                <p className="mt-1 text-lg font-extrabold text-ink">{bookingId}</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-muted">Advance Paid</p>
                <p className="mt-1 text-lg font-extrabold text-brand">₹{advanceAmount.toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-muted">Balance Due</p>
                <p className="mt-1 text-lg font-extrabold text-ink">₹{balanceAmount.toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-muted">Due Date</p>
                <p className="mt-1 text-lg font-extrabold text-ink">{dueDate}</p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <a
                href={customerEmailLink}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sky px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <Mail size={16} /> Send Receipt by Email
              </a>
              <a
                href={customerWhatsAppLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-500 px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
              >
                <MessageCircle size={16} /> Send Receipt by WhatsApp
              </a>
              <a
                href={adminEmailLink}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-white px-4 font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-sky"
              >
                <Mail size={16} /> Notify Admin Email
              </a>
              <a
                href={adminWhatsAppLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-white px-4 font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-green-500"
              >
                <Phone size={16} /> Notify Admin WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 font-extrabold text-white transition hover:-translate-y-0.5"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
