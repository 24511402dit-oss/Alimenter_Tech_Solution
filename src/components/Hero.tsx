'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Database, Cpu, Network } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-grid">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-accent-gold/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                The AI-Driven Enterprise
              </div>
              <h1 className="font-outfit text-5xl md:text-7xl font-bold leading-[1.1] text-foreground mb-6">
                Engineering <span className="text-primary">Digital Advantage</span> for Scale
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl leading-relaxed">
                Oracle Cloud. AI. Data. Scaled with Precision. We transform enterprise architecture into high-performance digital engines.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-all flex items-center group glow-primary">
                  Explore Solutions
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white text-foreground border border-border font-bold rounded-full hover:bg-background-alt transition-all flex items-center group">
                  <Play className="mr-2 w-4 h-4 text-primary fill-primary" />
                  See Live Demo
                </button>
              </div>
              
              {/* Trust Bar Metrics Overlay */}
              <div className="mt-16 grid grid-cols-3 gap-8 pt-8 border-t border-border/50 max-w-lg">
                <div>
                  <div className="text-3xl font-bold text-foreground">100+</div>
                  <div className="text-sm text-foreground/50">Enterprises</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">5+</div>
                  <div className="text-sm text-foreground/50">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">99.9%</div>
                  <div className="text-sm text-foreground/50">Reliability</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative perspective-1000"
            >
              <div className="relative z-10 glass rounded-3xl p-6 border border-white/40 shadow-2xl overflow-hidden group">
                <div className="aspect-square bg-slate-900 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  {/* Floating Tech Icons */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-64 h-64 border-2 border-dashed border-white/10 rounded-full"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute w-48 h-48 border border-dashed border-primary/20 rounded-full"
                    />
                  </div>
                  
                  <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                    <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex flex-col items-center justify-center">
                      <Cpu className="w-8 h-8 text-primary mb-2" />
                      <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest text-center">AI Compute</span>
                    </div>
                    <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex flex-col items-center justify-center">
                      <Database className="w-8 h-8 text-accent-gold mb-2" />
                      <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest text-center">Cloud Data</span>
                    </div>
                    <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex flex-col items-center justify-center">
                      <Network className="w-8 h-8 text-accent-green mb-2" />
                      <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest text-center">Network</span>
                    </div>
                    <div className="p-4 bg-primary text-white rounded-xl flex flex-col items-center justify-center">
                      <ArrowRight className="w-8 h-8 mb-2" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-center">Scale</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative side badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 top-1/4 z-20 px-4 py-2 bg-accent-green text-white text-xs font-bold rounded-lg shadow-lg flex items-center"
              >
                Face Verified <span className="ml-2 w-2 h-2 bg-white rounded-full animate-pulse" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
