'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, TrendingUp, Users } from 'lucide-react';

const features = [
  {
    title: 'Integration with Impact',
    desc: 'We don’t just connect systems; we synchronize business strategies with architectural precision.',
    icon: <Users className="w-10 h-10" />,
    visual: 'nodes'
  },
  {
    title: 'Service with Perspective',
    desc: 'Blending human expertise with AI-driven insights to solve complex operational bottlenecks.',
    icon: <ShieldCheck className="w-10 h-10" />,
    visual: 'collaboration'
  },
  {
    title: 'Finding the Unseen Edge',
    desc: 'Unlocking hidden data patterns to reveal predictive growth opportunities for your enterprise.',
    icon: <TrendingUp className="w-10 h-10" />,
    visual: 'insights'
  }
];

export const WhyUs = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-foreground mb-8">
                Built for Impact. <br />
                <span className="text-primary">Designed for Scale.</span>
              </h2>
              <p className="text-lg text-foreground/60 mb-12 leading-relaxed">
                Traditional consulting focuses on maintenance. We focus on evolution. Every integration we build is designed to be a foundation for the next decade of AI-driven growth.
              </p>

              <div className="space-y-10">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-background-alt rounded-2xl flex items-center justify-center text-primary border border-border group-hover:bg-primary group-hover:text-white transition-all">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden bg-slate-900 aspect-square p-12 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover opacity-20" />
              
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[120%] h-[120%] border border-primary/20 rounded-full border-dashed" 
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[80%] h-[80%] border border-accent-gold/20 rounded-full border-dashed" 
                />
                
                <div className="text-center">
                  <div className="text-6xl font-bold text-white mb-2 font-outfit">10x</div>
                  <div className="text-primary font-bold tracking-widest uppercase text-sm">Deployment Speed</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
