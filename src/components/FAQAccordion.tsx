import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Qual é o horário de funcionamento?',
    answer: 'Atendemos de segunda a domingo, das 11h às 23h, com intervalos para almoço e jantar.',
  },
  {
    question: 'É possível fazer reservas?',
    answer: 'Sim! Basta clicar no botão de reserva ou entrar em contato via WhatsApp para garantir sua mesa.',
  },
  {
    question: 'O restaurante oferece opções vegetarianas?',
    answer: 'Sim, temos um cardápio diversificado com opções vegetarianas e veganas.',
  },
  {
    question: 'Qual é a política de entrega?',
    answer: 'Trabalhamos com entrega própria dentro de Porto Alegre e região metropolitana.',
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
