'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Send, Cpu, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                A
              </div>
              <span className="font-outfit font-bold text-2xl tracking-tight">
                Alimenter Tech Solution
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed mb-8">
              Engineering Digital Advantage for the AI-Driven Enterprise. Oracle Cloud experts scaled with precision.
            </p>
            <div className="flex space-x-4">
              {[Globe, Send, Cpu, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Solutions</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/services" className="hover:text-primary transition-colors">Oracle Cloud ERP</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">AI & Automation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Managed Services</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Experience Design</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Company</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/#case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link href="/#careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Newsletter</h4>
            <p className="text-white/60 mb-6">Get the latest insights on enterprise AI and cloud engineering.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@company.com" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 focus:outline-none focus:border-primary transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary rounded-full font-bold hover:bg-primary-hover transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center text-white/40 text-sm">
          <p>© 2024 Alimenter Tech Solution Inc. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
