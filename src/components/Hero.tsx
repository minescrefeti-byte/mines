import React from 'react';
import { Phone } from 'lucide-react';

const KIWIFY_LINK = 'https://kiwify.com.br/your-product-link';

export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center min-h-screen bg-gray-950 bg-cover bg-center"
      style={{ backgroundImage: "url('/training-hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-70" />
      <div className="relative z-10 max-w-2xl text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Treinos & Dietas 100% Personalizadas
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Receba um plano completo, adaptado ao seu objetivo, nível e restrições. Vídeos, cardápios e suporte direto com especialistas.
        </p>
        <a
          href={KIWIFY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Adquira seu plano"
          className="inline-flex items-center justify-center bg-primary hover:bg-royal text-white font-medium py-3 px-6 rounded-full transition-colors duration-200 transform hover:scale-105"
        >
          <Phone className="w-5 h-5 mr-2 text-royal" />
          Começar Agora
        </a>
      </div>
    </section>
  );
}
