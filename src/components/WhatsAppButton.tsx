import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/628123456789?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Sop%20Connective"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[hsl(142,70%,40%)] rounded-full flex items-center justify-center shadow-warm hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={24} className="text-[hsl(0,0%,100%)]" />
  </a>
);

export default WhatsAppButton;
