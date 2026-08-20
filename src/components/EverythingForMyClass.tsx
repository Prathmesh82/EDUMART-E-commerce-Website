import React, { useState } from 'react';
import { 
  AcademicProfile, 
  Product, 
  ProductCategory 
} from '../types';
import { 
  Sparkles, 
  PackageCheck, 
  BookOpen, 
  Check, 
  ShoppingBag, 
  Wrench, 
  GraduationCap, 
  Award, 
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  Zap,
  Tag,
  Heart
} from 'lucide-react';
import { searchAndRankProducts } from '../utils/academicSearchParser';

interface EverythingForMyClassProps {
  profile: AcademicProfile;
  products: Product[];
  onOpenProfileSelector: () => void;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  currency: 'USD' | 'INR';
  wishlistProductIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

export const EverythingForMyClass: React.FC<EverythingForMyClassProps> = ({
  profile,
  products,
  onOpenProfileSelector,
  onAddToCart,
  onProductClick,
  currency,
  wishlistProductIds = [],
  onToggleWishlist
}) => {
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('All');
  const [addedKitId, setAddedKitId] = useState<string | null>(null);

  // Filter and rank products for this academic profile
  const relevantProducts = searchAndRankProducts(products, '', profile);

  // Find starter kit for this profile
  const starterKit = relevantProducts.find(
    p => p.isStarterBundle && (
      (profile?.courseOrClass && p.grades.some(g => g.toLowerCase().includes(profile.courseOrClass.toLowerCase()))) ||
      (profile?.stage && p.stage === profile.stage)
    )
  ) || products.find(p => p.isStarterBundle);

  // Filter products by selected category tab
  const filteredProducts = relevantProducts.filter(p => {
    if (activeCategoryTab === 'All') return true;
    if (activeCategoryTab === 'Starter Kits') return p.category === 'Starter Kits' || p.isStarterBundle;
    if (activeCategoryTab === 'Textbooks') return p.category === 'Textbooks' || p.category === 'Reference Books';
    if (activeCategoryTab === 'Stationery') return p.category === 'Stationery' || p.category === 'Notebooks';
    if (activeCategoryTab === 'Calculators & Electronics') return p.category === 'Calculators & Electronics' || p.category === 'Lab Essentials';
    if (activeCategoryTab === 'Question Banks') return p.category === 'Question Banks' || p.category === 'Exam Prep Guides';
    if (activeCategoryTab === 'Toppers') return p.badge === 'Topper Choice' || p.rating >= 4.9;
    return p.category === activeCategoryTab;
  });

  const handleAddStarterKit = (kit: Product) => {
    onAddToCart(kit);
    setAddedKitId(kit.id);
    setTimeout(() => setAddedKitId(null), 2500);
  };

  const categoryTabs = [
    { id: 'All', label: 'All Essentials', count: relevantProducts.length },
    { id: 'Starter Kits', label: 'Complete Starter Kits', icon: '🎁' },
    { id: 'Textbooks', label: 'Textbooks & References', icon: '📚' },
    { id: 'Stationery', label: 'Stationery & Notebooks', icon: '✏️' },
    { id: 'Calculators & Electronics', label: 'Calculators & Lab Gear', icon: '🧮' },
    { id: 'Question Banks', label: 'PYQs & Exam Prep', icon: '📑' },
    { id: 'Toppers', label: 'Topper Picks (4.9+ ★)', icon: '⭐' },
  ];

  return (
    <section className="bg-slate-50/70 border-y border-slate-200/80 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ==================================================================== */}
        {/* CLASS HERO BANNER */}
        {/* ==================================================================== */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-xl">
          
          {/* Subtle decorative background patterns */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-blue-500/30 border border-blue-400/30 text-blue-200 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                  Personalized Academic Portal
                </span>
                {profile.board && (
                  <span className="px-2.5 py-0.5 bg-white/10 text-white text-xs font-semibold rounded-md border border-white/10">
                    {profile.board} Board
                  </span>
                )}
                {profile.streamOrSpecialization && (
                  <span className="px-2.5 py-0.5 bg-indigo-500/30 text-indigo-100 text-xs font-medium rounded-md border border-indigo-400/20">
                    {profile.streamOrSpecialization}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Everything You Need for {profile?.courseOrClass || 'Your Studies'}
              </h1>

              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                Curated syllabus-aligned textbooks, certified stationery sets, lab supplies, and top-scoring question banks for {profile?.label || 'your curriculum'}.
              </p>

              {/* Quality Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-blue-200">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Prescribed Syllabus</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-blue-300" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>Verified Publishers</span>
                </div>
              </div>
            </div>

            {/* Switch Class / Course Action */}
            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                id="change-academic-profile-btn"
                onClick={onOpenProfileSelector}
                className="px-5 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2 group"
              >
                <RotateCcw className="w-4 h-4 text-blue-600 group-hover:-rotate-90 transition duration-300" />
                <span>Switch Class / Course</span>
              </button>
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 1-CLICK ALL-IN-ONE STARTER BUNDLE CALLOUT */}
        {/* ==================================================================== */}
        {starterKit && (
          <div className="bg-gradient-to-r from-amber-50 via-white to-blue-50 border-2 border-amber-300/80 rounded-2xl p-6 sm:p-7 relative shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-slate-200 shadow-sm bg-white">
                  <img
                    src={starterKit.image}
                    alt={starterKit.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 left-1 bg-amber-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-sm">
                    SAVE 25%
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/70 px-2 py-0.5 rounded">
                      1-Click Complete Academic Kit
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      ★ {starterKit.rating} ({starterKit.reviewsCount} verified reviews)
                    </span>
                  </div>

                  <h3 
                    onClick={() => onProductClick(starterKit)}
                    className="font-bold text-slate-900 text-base sm:text-lg hover:text-blue-600 transition cursor-pointer"
                  >
                    {starterKit.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 max-w-2xl">
                    {starterKit.description}
                  </p>

                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-lg sm:text-xl font-extrabold text-blue-900">
                      {currency === 'USD' ? `$${starterKit.priceUSD.toFixed(2)}` : `₹${starterKit.priceINR}`}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      {currency === 'USD' ? `$${(starterKit.priceUSD * 1.35).toFixed(2)}` : `₹${Math.round(starterKit.priceINR * 1.35)}`}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      Bundle Savings Included
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto">
                <button
                  id={`add-starter-kit-btn-${starterKit.id}`}
                  onClick={() => handleAddStarterKit(starterKit)}
                  className={`w-full md:w-auto px-6 py-3.5 rounded-xl font-bold text-sm transition shadow-md flex items-center justify-center gap-2 ${
                    addedKitId === starterKit.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20'
                  }`}
                >
                  {addedKitId === starterKit.id ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added Kit to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add Complete Class Kit to Bag</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* INTERACTIVE CATEGORY TABS */}
        {/* ==================================================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Class Catalog & Subject Materials
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Showing {filteredProducts.length} recommended items
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoryTabs.map((tab) => {
              const isActive = activeCategoryTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`category-filter-tab-${tab.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setActiveCategoryTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-600/20'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {tab.icon && <span>{tab.icon}</span>}
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ml-1 ${
                      isActive ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* PRODUCTS GRID */}
        {/* ==================================================================== */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 hover:shadow-lg transition flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Image and Badges */}
                  <div 
                    onClick={() => onProductClick(product)}
                    className="relative h-48 bg-slate-100 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {product.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm text-white ${
                          product.badge === 'Topper Choice' ? 'bg-amber-600' :
                          product.badge === 'Bestseller' ? 'bg-indigo-600' :
                          product.badge === 'Curriculum Pick' ? 'bg-blue-600' : 'bg-rose-600'
                        }`}>
                          {product.badge}
                        </span>
                      )}
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/90 text-slate-800 backdrop-blur-sm shadow-sm">
                        {product.category}
                      </span>
                    </div>

                    <div className="absolute top-2 right-2 z-10">
                      {onToggleWishlist && (
                        <button
                          id={`wishlist-btn-class-${product.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(product);
                          }}
                          className={`p-1.5 rounded-full shadow-sm backdrop-blur-md transition cursor-pointer ${
                            wishlistProductIds.includes(product.id)
                              ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                              : 'bg-white/90 text-slate-400 hover:text-rose-600 hover:bg-white'
                          }`}
                          title={wishlistProductIds.includes(product.id) ? 'Remove from Saved' : 'Save for later'}
                          aria-label="Save for later"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 transition ${
                              wishlistProductIds.includes(product.id)
                                ? 'fill-rose-500 text-rose-500 scale-110'
                                : 'text-slate-500 hover:text-rose-600'
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-md text-[11px] font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span>{product.rating}</span>
                      <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-medium truncate max-w-[150px]">{product.subject}</span>
                      <span className="font-semibold text-blue-600">{product.formatOrType}</span>
                    </div>

                    <h3 
                      onClick={() => onProductClick(product)}
                      className="font-bold text-slate-900 text-sm hover:text-blue-600 transition cursor-pointer line-clamp-2 leading-snug"
                    >
                      {product.name}
                    </h3>

                    {product.highlights && product.highlights.length > 0 && (
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {product.highlights[0]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer and Price */}
                <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-3">
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Price</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {currency === 'USD' ? `$${product.priceUSD.toFixed(2)}` : `₹${product.priceINR}`}
                    </span>
                  </div>

                  <button
                    id={`add-to-cart-btn-${product.id}`}
                    onClick={() => onAddToCart(product)}
                    className="px-3.5 py-2 bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5 group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900">No items found in this subcategory</h3>
            <p className="text-xs text-slate-500">
              Try switching to &quot;All Essentials&quot; or explore related books for {profile?.courseOrClass || 'your course'}.
            </p>
            <button
              onClick={() => setActiveCategoryTab('All')}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Show All Items for My Class
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
