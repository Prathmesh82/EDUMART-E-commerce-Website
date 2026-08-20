import React, { useState } from 'react';
import { ShoppingCart, User, Search, Store, GraduationCap } from 'lucide-react';
import { EduMartLogo } from './EduMartLogo';
import { ViewMode } from '../types';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cartCount: number;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  currency: 'USD' | 'INR';
  onToggleCurrency: () => void;
  activeNavTab?: string;
  onSelectNavTab?: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  onSearch,
  searchQuery,
  currency,
  onToggleCurrency,
  activeNavTab = 'All',
  onSelectNavTab,
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      onSearch(localSearch.trim());
      onNavigate('catalog');
    }
  };

  const navLinks = [
    { name: 'Books', filter: 'Textbooks' },
    { name: 'Stationery', filter: 'Stationery' },
    { name: 'Exam Prep', filter: 'Exam Prep Guides' },
    { name: 'Tutors', filter: 'Tutors' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-6 shrink-0">
            <EduMartLogo
              onClick={() => onNavigate('home')}
              size="md"
            />
          </div>

          {/* Search bar (in Catalog / Header mode if applicable) */}
          {currentView !== 'home' ? (
            <div className="flex-1 max-w-xl mx-4 hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  id="header-search-input"
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search products, textbooks, stationery..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                />
              </form>
            </div>
          ) : (
            <div className="flex-1" />
          )}

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((item) => {
              const isActive = activeNavTab === item.name || activeNavTab === item.filter;
              return (
                <button
                  key={item.name}
                  id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    if (onSelectNavTab) onSelectNavTab(item.name);
                    onNavigate('catalog');
                  }}
                  className={`relative text-sm font-medium transition py-1 text-slate-600 hover:text-blue-600 ${
                    isActive ? 'text-blue-600 font-semibold' : ''
                  }`}
                >
                  {item.name}
                  {isActive && currentView === 'catalog' && (
                    <span className="absolute bottom-[-18px] left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Currency Toggle */}
            <button
              id="currency-toggle-btn"
              onClick={onToggleCurrency}
              title={`Switch currency (Current: ${currency})`}
              className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition border border-slate-200/60"
            >
              {currency === 'USD' ? '$ USD' : '₹ INR'}
            </button>

            {/* Seller Switch Button */}
            <button
              id="header-seller-dashboard-btn"
              onClick={() => onNavigate(currentView === 'seller' ? 'home' : 'seller')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentView === 'seller'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {currentView === 'seller' ? 'Student View' : 'Seller Hub'}
              </span>
            </button>

            {/* Cart Icon with Badge */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 bg-blue-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in-50">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Avatar / Icon */}
            <button
              id="header-profile-btn"
              onClick={() => onNavigate('seller')}
              className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition"
              aria-label="User Account"
            >
              <div className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 bg-slate-50">
                <User className="w-4 h-4" />
              </div>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
