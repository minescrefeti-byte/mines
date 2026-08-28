import React from 'react';
import { MessageSquare } from 'lucide-react';

const WHATSAPP_LINK =
  'https://api.whatsapp.com/send?phone=+55XXXXXXXXXXX&text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20uma%20reserva%20no%20Restaurante%20Porto%20Alegre';

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-black hover:bg-gray-800 text-white rounded-full p-4 shadow-lg transition-colors duration-200"
      aria-label="Contato via WhatsApp"
    >
      <MessageSquare className="w-6 h-6" />
    </a>
  );
}
