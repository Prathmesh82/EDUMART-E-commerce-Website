import React from 'react';
import { EduMartLogo } from './EduMartLogo';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
  onFilterCategory?: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onFilterCategory }) => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-20 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Brand & Mission Statement */}
          <div className="md:col-span-2 space-y-4">
            <EduMartLogo onClick={() => onNavigate('home')} size="md" />
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Empowering Scholars Worldwide with quality educational resources. Your premier destination for verified academic textbooks, instruments, and prep tools.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-4 font-sans">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-blue-600 transition"
                >
                  Academic Resources
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('seller')}
                  className="hover:text-blue-600 transition text-blue-600 font-medium"
                >
                  Seller Registration
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onFilterCategory) onFilterCategory('Exam Prep Guides');
                    onNavigate('catalog');
                  }}
                  className="hover:text-blue-600 transition"
                >
                  Exam Prep Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-4 font-sans">
              Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#privacy" className="hover:text-blue-600 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-blue-600 transition">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-4 font-sans">
              Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#faq" className="hover:text-blue-600 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#help" className="hover:text-blue-600 transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-600 transition">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 mt-12 pt-8 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2024 EduMart. Empowering Scholars Worldwide.</p>
          <div className="flex items-center space-x-6">
            <span>Verified Educational Marketplace</span>
            <span>•</span>
            <span>ISO 9001:2015 Certified Materials</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
