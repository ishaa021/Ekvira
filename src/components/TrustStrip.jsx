import { MessageCircle, Phone, ShieldCheck, WalletCards } from "lucide-react";

const trustItems = [
  [ShieldCheck, "Secure Booking", "Safe payments with confirmed hotels and trip inclusions."],
  [MessageCircle, "24/7 Chat", "Always available for route, hotel, and travel questions."],
  [Phone, "WhatsApp Support", "Direct communication for quotes, documents, and updates."],
  [WalletCards, "Price Guarantee", "Clear price promise across budget and premium packages."],
];

export default function TrustStrip() {
  return (
    
    <section className="py-16 bg-gray-50">
     
      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl font-bold text-gray-800">
          Why Travelers Trust Ekvira
        </h2>
        <p className="text-gray-500 mt-2">
          Because planning your trip should be easy, exciting, and secure.
        </p>
      </div>

      {/* GRID FIX HERE */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {trustItems.map(([Icon, title, text]) => (
          <div
            key={title}
            className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition"
          >
            <Icon className="w-8 h-8 mx-auto text-blue-600 mb-4" />

            <h3 className="text-lg font-semibold text-gray-800">
              {title}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}