import React from 'react';
import { Dumbbell, Apple, UserCheck, BarChart2 } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Dumbbell className="w-8 h-8 text-royal" />, 
    title: 'Planos de Treino',
    description: 'Rotinas estruturadas para todos os níveis, com vídeos demonstrativos.',
  },
  {
    icon: <Apple className="w-8 h-8 text-royal" />, 
    title: 'Planos de Dieta',
    description: 'Refeições balanceadas e adaptadas ao seu objetivo e restrições.',
  },
  {
    icon: <UserCheck className="w-8 h-8 text-royal" />, 
    title: 'Acompanhamento Profissional',
    description: 'Suporte direto com treinadores e nutricionistas via chat.',
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-royal" />, 
    title: 'Resultados Garantidos',
    description: 'Monitoramento de progresso e ajustes contínuos para evolução constante.',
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
