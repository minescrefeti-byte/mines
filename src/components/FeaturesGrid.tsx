import React from 'react';
import { Coffee, Utensils, MapPin, Clock } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Coffee className="w-8 h-8 text-royal" />, // #2563eb via custom class
    title: 'Café Especial',
    description: 'Grãos selecionados e torra artesanal para um sabor incomparável.',
  },
  {
    icon: <Utensils className="w-8 h-8 text-royal" />, 
    title: 'Menu Variado',
    description: 'Pratos típicos gaúchos e opções internacionais preparados com excelência.',
  },
  {
    icon: <MapPin className="w-8 h-8 text-royal" />, 
    title: 'Localização Central',
    description: 'No coração de Porto Alegre, fácil acesso e estacionamento próprio.',
  },
  {
    icon: <Clock className="w-8 h-8 text-royal" />, 
    title: 'Horário Flexível',
    description: 'Atendimento de segunda a domingo, das 11h às 23h.',
  },
];

export default function FeaturesGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, idx) => (
        <article
          key={idx}
          className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300"
        >
          <div className="flex items-center justify-center mb-4">{feature.icon}</div>
          <h3 className="text-xl font-semibold text-white mb-2 text-center">{feature.title}</h3>
          <p className="text-gray-300 text-center text-sm">{feature.description}</p>
        </article>
      ))}
    </div>
  );
}
