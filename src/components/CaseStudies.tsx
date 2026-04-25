'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Factory, Stethoscope, Landmark, ArrowRight } from 'lucide-react';

const cases = [
  {
    industry: 'Retail',
    title: 'Smart Inventory Prediction',
    desc: 'Reducing stockouts by 35% through AI-driven demand forecasting integrated with Oracle SCM.',
    icon: <ShoppingBag className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop'
  },
  {
    industry: 'Manufacturing',
    title: 'Supply Chain Optimization',
    desc: 'Real-time logistics tracking and predictive maintenance for global factory lines.',
    icon: <Factory className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
  },
  {
    industry: 'Healthcare',
    title: 'Data Compliance & Automation',
    desc: 'Securing patient records and automating billing cycles with 100% HIPAA compliance.',
    icon: <Stethoscope className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1505751172107-573225a91200?q=80&w=2070&auto=format&fit=crop'
  },
  {
    industry: 'Finance',
    title: 'Risk & Reporting Systems',
    desc: 'Automating regulatory reporting and fraud detection with Oracle ERP Cloud.',
    icon: <Landmark className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop'
  }
];

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-background-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-foreground mb-6">
              Industry Use Cases
            </h2>
            <p className="text-lg text-foreground/60">
              See how we’ve engineered digital advantages across diverse enterprise sectors.
            </p>
          </div>
          <button className="hidden md:flex items-center text-primary font-bold hover:underline">
            View All Cases <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold text-primary uppercase tracking-widest">{item.industry}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-white/70 text-sm max-w-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {item.desc}
                </p>
                <button className="flex items-center text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
