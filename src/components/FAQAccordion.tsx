import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Como funciona o plano de treinos?',
    answer: 'Após a compra, você recebe um plano semanal com exercícios detalhados e vídeos explicativos.',
  },
  {
    question: 'As dietas são personalizadas?',
    answer: 'Sim, nossa equipe cria cardápios de acordo com seu objetivo, peso, altura e restrições alimentares.',
  },
  {
    question: 'Preciso de equipamento de academia?',
    answer: 'Oferecemos opções de treinos com e sem equipamentos, adequados para casa ou academia.',
  },
  {
    question: 'Como faço o acompanhamento?',
    answer: 'Você tem acesso a um chat exclusivo com seu treinador e nutricionista para tirar dúvidas e ajustar o plano.',
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h2 className="text-3xl font-bold text-center text-white mb-8">Perguntas Frequentes</h2>
      {faqData.map((item, idx) => (
        <div key={idx} className="bg-gray-800 rounded-lg overflow-hidden">
          <button
            onClick={() => toggle(idx)}
            className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
          >
            <span className="text-lg font-medium text-white">{item.question}</span>
            {openIndex === idx ? (
              <ChevronUp className="w-5 h-5 text-royal" />
            ) : (
              <ChevronDown className="w-5 h-5 text-royal" />
            )}
          </button>
          {openIndex === idx && (
            <div className="px-4 pb-4 text-gray-300">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
