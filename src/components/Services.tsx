'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Zap, Shield, BarChart3, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Oracle Cloud Engineering',
    sub: 'ERP | SCM | HCM',
    desc: 'Deep architecture migration and performance optimization for global enterprises.',
    icon: <Cloud className="w-8 h-8" />,
    color: 'bg-primary',
    points: ['Migration', 'Optimization', 'Security']
  },
  {
    title: 'AI + Automation Layer',
    sub: 'Intelligent Workflows',
    desc: 'Embedding predictive analytics and GenAI copilots into your core business processes.',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-accent-gold',
    points: ['GenAI Copilots', 'Predictive Analytics', 'Auto-Scaling']
  },
  {
    title: 'Managed Operations',
    sub: '24/7 Monitoring',
    desc: 'Proactive system performance tuning and automated compliance monitoring.',
    icon: <Shield className="w-8 h-8" />,
    color: 'bg-accent-green',
    points: ['24/7 Support', 'Threat Detection', 'Tuning']
  },
  {
    title: 'Experience Layer',
    sub: 'Decision Systems',
    desc: 'Modern dashboards and CX transformation to visualize complex data streams.',
    icon: <BarChart3 className="w-8 h-8" />,
    color: 'bg-slate-900',
    points: ['Dashboards', 'CX Transformation', 'Data viz']
  }
];

export const Services = () => {
  return (
    <section id="solutions" className="py-24 bg-background-alt relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary text-sm font-bold mb-4 border border-primary/10"
          >
            Our Solutions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-outfit font-bold text-foreground mb-6"
          >
            Built for Impact. Designed for Scale.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            We go beyond generic consulting. We engineer the specific competitive edges that drive market leadership.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 bg-white border border-border rounded-3xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl ${service.color}`} />
              
              <div className={`w-14 h-14 rounded-2xl ${service.color} text-white flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-primary/10`}>
                {service.icon}
              </div>
              
              <div className="mb-2 text-xs font-bold text-primary uppercase tracking-widest">{service.sub}</div>
              <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-8">{service.desc}</p>
              
              <ul className="space-y-3 mb-8">
                {service.points.map(point => (
                  <li key={point} className="flex items-center text-xs font-semibold text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-2" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-border/50 flex justify-between items-center group-hover:border-primary/20 transition-colors">
                <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 group-hover:text-primary transition-colors">Learn More</span>
                <ArrowUpRight className="w-5 h-5 text-foreground/20 group-hover:text-primary transition-all group-hover:rotate-12" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
