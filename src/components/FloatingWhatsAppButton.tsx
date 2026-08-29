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
      aria-label="Contato via WhatsApp"
      className="fixed bottom-6 right-6 bg-primary hover:bg-royal text-white rounded-full p-4 shadow-lg transition-colors duration-200 transform hover:scale-105"
    >
      <MessageSquare className="w-6 h-6 text-royal" />
    </a>
  );
}
