import React from 'react';
import { Phone } from 'lucide-react';

const WHATSAPP_LINK =
  'https://api.whatsapp.com/send?phone=+55XXXXXXXXXXX&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20Restaurante%20Porto%20Alegre';

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen bg-gray-950 bg-cover bg-center" style={{ backgroundImage: "url('/hero-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-60" />
      <div className="relative z-10 max-w-2xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Bem‑vindo ao Restaurante Porto Alegre
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Experimente a culinária autêntica de Porto Alegre em um ambiente premium e aconchegante.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-black hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-full transition-colors duration-200"
        >
          <Phone className="w-5 h-5 mr-2" />
          Reserve sua mesa agora
        </a>
      </div>
    </section>
  );
}
