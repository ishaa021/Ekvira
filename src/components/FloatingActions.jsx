import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { email, whatsappNumber } from "../data/travelData";

const supportHours = {
  start: 8,
  end: 22,
};

function isSupportOnline() {
  const indiaTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  const hour = new Date(indiaTime).getHours();
  return hour >= supportHours.start && hour < supportHours.end;
}

export default function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);
  const [preChatStarted, setPreChatStarted] = useState(false);
  const [statusOnline, setStatusOnline] = useState(isSupportOnline);
  const [lead, setLead] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const planningMessage = encodeURIComponent(
    "Hi Ekvira Travels! I need help with travel planning."
  );

  const tawkConfigured =
    Boolean(import.meta.env.VITE_TAWK_PROPERTY_ID) &&
    Boolean(import.meta.env.VITE_TAWK_WIDGET_ID);

  useEffect(() => {
    setStatusOnline(isSupportOnline());
  }, []);

  useEffect(() => {
    if (!tawkConfigured) return undefined;
    if (document.getElementById("tawk-script")) return undefined;

    const script = document.createElement("script");
    script.id = "tawk-script";
    script.async = true;
    script.src = `https://embed.tawk.to/${import.meta.env.VITE_TAWK_PROPERTY_ID}/${import.meta.env.VITE_TAWK_WIDGET_ID}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [tawkConfigured]);

  const adminNotificationLinks = useMemo(() => {
    const summary = [
      "New chat support lead",
      `Name: ${lead.name || "Not provided"}`,
      `Phone: ${lead.phone || "Not provided"}`,
      `Message: ${lead.message || "Needs support"}`,
    ].join("\n");

    return {
      whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`,
      email: `mailto:${email}?subject=${encodeURIComponent("New Chat Support Lead")}&body=${encodeURIComponent(summary)}`,
    };
  }, [lead]);

  const handleStartChat = (event) => {
    event.preventDefault();
    if (!lead.name.trim() || !lead.phone.trim()) return;

    setPreChatStarted(true);

    if (tawkConfigured && statusOnline && window.Tawk_API?.maximize) {
      window.Tawk_API.maximize();
    }
  };

  const handleOfflineSubmit = (event) => {
    event.preventDefault();
    if (!lead.name.trim() || !lead.phone.trim() || !lead.message.trim()) return;

    window.open(adminNotificationLinks.whatsapp, "_blank", "noopener,noreferrer");
    window.open(adminNotificationLinks.email, "_blank");
    setSubmitted(true);
  };

  return (
    <>
      <a
        className="float-whatsapp group"
        href={`https://wa.me/${whatsappNumber}?text=${planningMessage}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle />
        <span className="whatsapp-tooltip">Chat with us on WhatsApp</span>
      </a>

      {chatOpen && (
        <div className="fixed bottom-20 left-5 z-40 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-travel">
          <div className="flex items-start justify-between bg-ink px-4 py-4 text-white">
            <div>
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${statusOnline ? "bg-green-400" : "bg-slate-400"}`} />
                <p className="font-extrabold">24/7 Chat Support</p>
              </div>
              <p className="mt-1 text-sm text-white/75">
                {statusOnline ? "Our team is online now." : "We're offline. Leave your message and we'll reply in the morning."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close support widget"
              className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 p-4">
            {!preChatStarted && !submitted && (
              <form className="grid gap-3" onSubmit={statusOnline ? handleStartChat : handleOfflineSubmit}>
                <div className="rounded-xl bg-slate-50 p-3 text-sm text-muted">
                  Hi there. Before we start, please share your name and phone number so our travel team can help you quickly.
                </div>
                <input
                  className="min-h-11 rounded-md border border-line bg-slate-50 px-3 outline-none transition focus:border-sky focus:bg-white"
                  placeholder="Your name"
                  value={lead.name}
                  onChange={(event) => setLead((current) => ({ ...current, name: event.target.value }))}
                />
                <input
                  className="min-h-11 rounded-md border border-line bg-slate-50 px-3 outline-none transition focus:border-sky focus:bg-white"
                  placeholder="Phone number"
                  value={lead.phone}
                  onChange={(event) => setLead((current) => ({ ...current, phone: event.target.value }))}
                />
                {!statusOnline && (
                  <textarea
                    rows="4"
                    className="rounded-md border border-line bg-slate-50 px-3 py-3 outline-none transition focus:border-sky focus:bg-white"
                    placeholder="Leave your message"
                    value={lead.message}
                    onChange={(event) => setLead((current) => ({ ...current, message: event.target.value }))}
                  />
                )}
                <button
                  type="submit"
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 font-extrabold text-white transition hover:-translate-y-0.5 ${
                    statusOnline ? "bg-sky hover:bg-blue-700" : "bg-brand hover:bg-brand-dark"
                  }`}
                >
                  <Send size={16} />
                  {statusOnline ? "Start Chat" : "Send Message"}
                </button>
              </form>
            )}

            {preChatStarted && statusOnline && (
              <div className="grid gap-3">
                <div className="rounded-xl bg-emerald-50 p-3 text-sm text-brand-dark">
                  Welcome, {lead.name}. {tawkConfigured
                    ? "Our Tawk.to chat is ready. If the chat bubble does not open automatically, use the launcher at the bottom."
                    : "Tawk.to is selected for this project, but the property ID/widget ID is not configured yet. You can still continue via WhatsApp below."}
                </div>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Hi Ekvira Travels! My name is ${lead.name} and I need support. My phone number is ${lead.phone}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-500 px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
                >
                  <MessageCircle size={16} /> Continue on WhatsApp
                </a>
              </div>
            )}

            {submitted && (
              <div className="grid gap-3">
                <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                  We&apos;re offline. Leave your message and we&apos;ll reply in the morning.
                </div>
                <a
                  href={adminNotificationLinks.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-500 px-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-600"
                >
                  <MessageCircle size={16} /> Notify on WhatsApp
                </a>
              </div>
            )}

            <p className="text-xs leading-5 text-muted">
              Recommended integration: <strong>Tawk.to</strong>. With a real Tawk account connected, chat messages can be received by the admin in the Tawk mobile app.
            </p>
          </div>
        </div>
      )}

      <button
        className="float-chat"
        aria-label="Open live chat"
        onClick={() => setChatOpen((current) => !current)}
        type="button"
        title="Open support chat"
      >
        <span className={statusOnline ? "bg-green-500" : "bg-slate-400"} />
        <Bot size={20} />
        Live Chat
      </button>
    </>
  );
}
