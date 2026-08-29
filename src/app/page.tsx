import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturesGrid from '@/components/FeaturesGrid';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import FAQAccordion from '@/components/FAQAccordion';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function HomePage() {
  return (
    <main className={`${inter.variable} font-sans bg-white text-black dark:bg-black dark:text-white min-h-screen`}>
      <Header />
      <Hero />
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <FeaturesGrid />
      </section>
      <Pricing />
      <Testimonials />
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900">
        <FAQAccordion />
      </section>
      <FloatingWhatsAppButton />
    </main>
  );
}
