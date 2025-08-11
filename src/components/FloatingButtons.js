// components/FloatingButtons.jsx
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function FloatingButtons() {
  return (
    <div className="fixed right-4 top-1/3 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/1234567890" // replace with your number
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition transform hover:scale-110"
      >
        <FaWhatsapp size={24} />
      </a>

      {/* Call Button */}
      <a
        href="tel:+1234567890" // replace with your phone number
        className="bg-yellow-400 hover:bg-yellow-500 text-black p-3 rounded-full shadow-lg transition transform hover:scale-110"
      >
        <FaPhoneAlt size={20} />
      </a>
    </div>
  );
}
