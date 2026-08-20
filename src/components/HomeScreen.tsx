import React, { useState } from 'react';
import { 
  BookOpen, 
  Pencil, 
  Calculator, 
  GraduationCap, 
  Search, 
  ChevronDown, 
  CheckCircle2, 
  ShoppingCart, 
  ArrowRight,
  Store,
  Star,
  Sparkles,
  Layers,
  Wrench,
  Award,
  Microscope,
  Check
} from 'lucide-react';
import { Product, AcademicProfile } from '../types';
import { EducationSelector } from './EducationSelector';
import { EverythingForMyClass } from './EverythingForMyClass';
import { EDUCATION_STAGES, POPULAR_PROFILES } from '../data/educationHierarchy';

interface HomeScreenProps {
  products: Product[];
  academicProfile: AcademicProfile;
  onSelectAcademicProfile: (profile: AcademicProfile) => void;
  onSelectCategory: (category: string) => void;
  onSearch: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  onBecomeSeller: () => void;
  onViewAllRecommended: () => void;
  currency: 'USD' | 'INR';
  wishlistProductIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  academicProfile,
  onSelectAcademicProfile,
  onSelectCategory,
  onSearch,
  onAddToCart,
  onOpenProduct,
  onBecomeSeller,
  onViewAllRecommended,
  currency,
  wishlistProductIds = [],
  onToggleWishlist,
}) => {
  const [searchKeywords, setSearchKeywords] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const categories = [
    { name: 'Textbooks', icon: BookOpen, filter: 'Textbooks', desc: 'Prescribed syllabus & reference books' },
    { name: 'Starter Kits', icon: Layers, filter: 'Starter Kits', desc: 'All-in-one class bundled packages' },
    { name: 'Stationery', icon: Pencil, filter: 'Stationery', desc: 'Registers, geometry sets & pens' },
    { name: 'Calculators & Electronics', icon: Calculator, filter: 'Calculators & Electronics', desc: 'Casio ClassWiz & lab instruments' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchKeywords.trim()) {
      onSearch(searchKeywords.trim());
    } else {
      onSearch(academicProfile?.courseOrClass || '');
    }
  };

  const getStageIcon = (stageId: string) => {
    switch (stageId) {
      case 'School': return <GraduationCap className="w-5 h-5" />;
      case 'Diploma': return <Wrench className="w-5 h-5" />;
      case 'Undergraduate': return <BookOpen className="w-5 h-5" />;
      case 'Postgraduate': return <Award className="w-5 h-5" />;
      case 'Research': return <Microscope className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* ==================================================================== */}
      {/* HERO SECTION */}
      {/* ==================================================================== */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
        
        {/* Subtle pill tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>1st Standard to Post Graduation & Research</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
          Everything You Need for Your <br className="hidden sm:inline" />
          Studies, In One Place.
        </h1>
        
        <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
          Select your class, course, or degree. We assemble your exact syllabus books, starter kits, lab essentials, and exam tools.
        </p>

        {/* Combined Class Selector & Search Input Bar */}
        <div className="mt-8 max-w-3xl mx-auto">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row items-center bg-white border border-slate-200 rounded-2xl sm:rounded-full p-2 shadow-[0_4px_25px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition gap-2"
          >
            {/* Active Class Pill Trigger */}
            <button
              type="button"
              id="hero-open-profile-selector-btn"
              onClick={() => setIsProfileModalOpen(true)}
              className="w-full sm:w-auto px-4 py-2.5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 sm:bg-transparent rounded-xl sm:rounded-full hover:bg-slate-100 transition border-b sm:border-b-0 sm:border-r border-slate-200/80 max-w-xs truncate group"
            >
              <div className="truncate text-left pr-1">
                <span className="text-[10px] text-slate-400 font-medium block uppercase tracking-wider">
                  Selected Class
                </span>
                <span className="font-bold text-blue-900 truncate block">
                  {academicProfile?.courseOrClass || 'Select Class / Course'}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-blue-600 ml-2 shrink-0" />
            </button>

            {/* Natural Language Search Input */}
            <div className="relative flex-1 w-full flex items-center px-3">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                id="hero-search-input"
                type="text"
                value={searchKeywords}
                onChange={(e) => setSearchKeywords(e.target.value)}
                placeholder="Try &apos;BTech CSE 2nd year&apos;, &apos;10th CBSE science&apos;, &apos;Casio fx-991EX&apos;..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-2"
              />
            </div>

            {/* Find Materials Action Button */}
            <button
              type="submit"
              id="hero-find-materials-btn"
              className="w-full sm:w-auto px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl sm:rounded-full transition shadow-md shadow-blue-600/20 active:scale-95 shrink-0 flex items-center justify-center gap-1.5"
            >
              <span>Find Materials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Level Switchers */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-1">Quick Switch:</span>
            {POPULAR_PROFILES.slice(0, 4).map((pop, idx) => (
              <button
                key={idx}
                id={`hero-quick-profile-${idx}`}
                onClick={() => onSelectAcademicProfile(pop)}
                className={`text-xs px-2.5 py-1 rounded-full border transition ${
                  academicProfile?.label === pop.label
                    ? 'bg-blue-50 border-blue-300 text-blue-700 font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {pop.courseOrClass}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4-STEP EDUCATION LEVEL SELECTION SECTION (1st Standard to Post Grad) */}
      {/* ==================================================================== */}
      <section id="select-class-section" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EducationSelector
          currentProfile={academicProfile}
          onSelectProfile={onSelectAcademicProfile}
          onExploreClassPortal={() => {
            const el = document.getElementById('everything-for-my-class-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </section>

      {/* ==================================================================== */}
      {/* "EVERYTHING FOR MY CLASS" PERSONALIZED DASHBOARD */}
      {/* ==================================================================== */}
      <div id="everything-for-my-class-section">
        <EverythingForMyClass
          profile={academicProfile}
          products={products}
          onOpenProfileSelector={() => {
            const el = document.getElementById('select-class-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else setIsProfileModalOpen(true);
          }}
          onAddToCart={onAddToCart}
          onProductClick={onOpenProduct}
          currency={currency}
          wishlistProductIds={wishlistProductIds}
          onToggleWishlist={onToggleWishlist}
        />
      </div>

      {/* ==================================================================== */}
      {/* FEATURED CATEGORIES */}
      {/* ==================================================================== */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-sans">
              Explore Academic Categories
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Shop verified materials organized by category and equipment type
            </p>
          </div>
          <button
            id="view-all-categories-btn"
            onClick={onViewAllRecommended}
            className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                id={`category-card-${cat.filter.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => onSelectCategory(cat.filter)}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 text-left group hover:border-blue-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition">
                  <span>Browse Items</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* BECOME A SELLER / PUBLISHER BANNER */}
      {/* ==================================================================== */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          
          <div className="max-w-xl space-y-3.5 z-10">
            <span className="px-3 py-1 bg-white/10 text-blue-300 text-xs font-bold rounded-full uppercase tracking-wider inline-block">
              For Publishers & Academic Vendors
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Publish & Sell Educational Materials on EduMart
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Connect directly with students across schools, polytechnics, undergraduate colleges, and universities nationwide. Upload inventory, manage syllabus-specific kits, and fulfill orders with zero setup hassle.
            </p>
            <div className="pt-2">
              <button
                id="banner-become-seller-btn"
                onClick={onBecomeSeller}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/30 transition active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <Store className="w-4 h-4" />
                <span>Open Seller Hub</span>
              </button>
            </div>
          </div>

          <div className="relative shrink-0 text-blue-400/20 hidden md:block">
            <Store className="w-36 h-36 stroke-[1.2]" />
          </div>

        </div>
      </section>

      {/* ==================================================================== */}
      {/* MODAL POPUP FOR PROFILE SELECTOR (IF TRIGGERED) */}
      {/* ==================================================================== */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-in zoom-in-95">
            <EducationSelector
              currentProfile={academicProfile}
              onSelectProfile={(p) => {
                onSelectAcademicProfile(p);
                setIsProfileModalOpen(false);
              }}
              isModal={true}
              onClose={() => setIsProfileModalOpen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
};
