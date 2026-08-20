import React, { useState, useMemo, useEffect } from 'react';
import { 
  CheckCircle2, 
  ShoppingCart, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  HelpCircle, 
  Headphones, 
  SlidersHorizontal,
  Layers,
  DollarSign,
  Tag,
  Clock,
  Check,
  Search,
  Sparkles,
  RotateCcw,
  Heart
} from 'lucide-react';
import { Product, FilterState } from '../types';
import { CATEGORIES_LIST } from '../data/mockProducts';
import { searchAndRankProducts, parseAcademicSearchQuery } from '../utils/academicSearchParser';

interface CatalogScreenProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  currency: 'USD' | 'INR';
  initialSearchQuery?: string;
  selectedCategoryTab?: string;
  onResetToHome: () => void;
  wishlistProductIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  products,
  onAddToCart,
  onOpenProduct,
  currency,
  initialSearchQuery = 'Class 10 Science',
  selectedCategoryTab,
  onResetToHome,
  wishlistProductIds = [],
  onToggleWishlist,
}) => {
  const [activeFilterSection, setActiveFilterSection] = useState<'categories' | 'price' | 'brand' | 'rating' | 'availability'>('brand');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    selectedCategoryTab && selectedCategoryTab !== 'All' ? [selectedCategoryTab] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(currency === 'USD' ? 120 : 6000);
  const [availabilityOnly, setAvailabilityOnly] = useState<'all' | 'in-stock' | 'few-left'>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  useEffect(() => {
    if (selectedCategoryTab && selectedCategoryTab !== 'All') {
      setSelectedCategories([selectedCategoryTab]);
    }
  }, [selectedCategoryTab]);

  // Derived parsed tokens from natural language search query
  const parsedSearch = useMemo(() => {
    return parseAcademicSearchQuery(searchQuery);
  }, [searchQuery]);

  // Available brands derived from data
  const allBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    products.forEach((p) => brandsSet.add(p.brand));
    return Array.from(brandsSet);
  }, [products]);

  // Filter & Rank logic using intelligent Academic Search Engine
  const rankedAndFilteredProducts = useMemo(() => {
    // 1. First run academic search ranking
    const ranked = searchAndRankProducts(products, searchQuery);

    // 2. Then apply faceted filters
    return ranked.filter((p) => {
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      // Rating filter
      if (minRating !== null && p.rating < minRating) {
        return false;
      }
      // Price filter
      const price = currency === 'USD' ? p.priceUSD : p.priceINR;
      if (price > maxPrice) {
        return false;
      }
      // Availability
      if (availabilityOnly === 'few-left' && p.badge !== 'Few Left') {
        return false;
      }
      if (availabilityOnly === 'in-stock' && !p.inStock) {
        return false;
      }
      return true;
    });
  }, [products, searchQuery, selectedCategories, selectedBrands, minRating, maxPrice, availabilityOnly, currency]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinRating(null);
    setMaxPrice(currency === 'USD' ? 120 : 6000);
    setAvailabilityOnly('all');
  };

  const formatPrice = (prod: Product) => {
    if (currency === 'USD') {
      return `$${prod.priceUSD.toFixed(2)}`;
    }
    return `₹${prod.priceINR.toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-[#FDFDFE] pb-20">
      
      {/* Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500 font-medium">
          <button
            onClick={onResetToHome}
            className="hover:text-blue-600 transition cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-slate-600">Education Catalog</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-blue-600 font-semibold truncate max-w-xs">{searchQuery || 'All Items'}</span>
        </nav>
      </div>

      {/* Main Container: Sidebar + Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar: Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-[#F8FAFC]/90 border border-slate-200/80 rounded-2xl p-6 sticky top-28 space-y-6">
              
              {/* Filter Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-blue-600 font-sans">
                    Filters
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Refine your academic search
                  </p>
                </div>
                {(selectedCategories.length > 0 || selectedBrands.length > 0 || minRating !== null) && (
                  <button
                    onClick={handleResetFilters}
                    className="text-[11px] font-bold text-slate-400 hover:text-blue-600 flex items-center gap-1 transition"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>

              {/* Filter Navigation Buttons */}
              <div className="space-y-1.5">
                
                {/* Categories Tab */}
                <button
                  onClick={() => setActiveFilterSection(activeFilterSection === 'categories' ? 'brand' : 'categories')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeFilterSection === 'categories'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-4 h-4" />
                    <span>Categories</span>
                  </div>
                  {selectedCategories.length > 0 && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${activeFilterSection === 'categories' ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-700'}`}>
                      {selectedCategories.length}
                    </span>
                  )}
                </button>

                {/* Categories Expanded List */}
                {activeFilterSection === 'categories' && (
                  <div className="pl-4 pr-1 py-2 space-y-2 text-xs animate-in fade-in">
                    {CATEGORIES_LIST.map((cat) => (
                      <label key={cat} className="flex items-center gap-2 text-slate-700 cursor-pointer hover:text-blue-600">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="truncate">{cat}</span>
                      </label>
                    ))}
                  </div>
                )}

                {/* Price Range Tab */}
                <button
                  onClick={() => setActiveFilterSection(activeFilterSection === 'price' ? 'brand' : 'price')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeFilterSection === 'price'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <DollarSign className="w-4 h-4" />
                    <span>Price Range</span>
                  </div>
                </button>

                {/* Price Range Slider */}
                {activeFilterSection === 'price' && (
                  <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-3 animate-in fade-in">
                    <div className="flex justify-between text-xs text-slate-600 font-medium">
                      <span>Max Price:</span>
                      <span className="font-bold text-blue-600">
                        {currency === 'USD' ? `$${maxPrice}` : `₹${maxPrice}`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={currency === 'USD' ? 5 : 100}
                      max={currency === 'USD' ? 120 : 6000}
                      step={currency === 'USD' ? 2 : 100}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>
                )}

                {/* Brand Tab */}
                <button
                  onClick={() => setActiveFilterSection(activeFilterSection === 'brand' ? 'categories' : 'brand')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeFilterSection === 'brand'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Tag className="w-4 h-4" />
                    <span>Brand & Publisher</span>
                  </div>
                  {selectedBrands.length > 0 && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${activeFilterSection === 'brand' ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-700'}`}>
                      {selectedBrands.length}
                    </span>
                  )}
                </button>

                {/* Brand List */}
                {activeFilterSection === 'brand' && (
                  <div className="pl-4 pr-1 py-2 space-y-2 text-xs animate-in fade-in">
                    {allBrands.map((brand) => (
                      <label key={brand} className="flex items-center gap-2 text-slate-700 cursor-pointer hover:text-blue-600">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="truncate">{brand}</span>
                      </label>
                    ))}
                  </div>
                )}

                {/* Rating Tab */}
                <button
                  onClick={() => setActiveFilterSection(activeFilterSection === 'rating' ? 'brand' : 'rating')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeFilterSection === 'rating'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Star className="w-4 h-4" />
                    <span>Rating</span>
                  </div>
                </button>

                {activeFilterSection === 'rating' && (
                  <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 text-xs animate-in fade-in">
                    {[4.5, 4.0, 3.5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setMinRating(minRating === stars ? null : stars)}
                        className={`w-full flex items-center justify-between p-1.5 rounded hover:bg-slate-50 ${
                          minRating === stars ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{stars} & Above</span>
                        </div>
                        {minRating === stars && <Check className="w-3.5 h-3.5 text-blue-600" />}
                      </button>
                    ))}
                  </div>
                )}

                {/* Availability Tab */}
                <button
                  onClick={() => setActiveFilterSection(activeFilterSection === 'availability' ? 'brand' : 'availability')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeFilterSection === 'availability'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4" />
                    <span>Availability</span>
                  </div>
                </button>

                {activeFilterSection === 'availability' && (
                  <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 text-xs animate-in fade-in">
                    <button
                      type="button"
                      onClick={() => setAvailabilityOnly('all')}
                      className={`w-full text-left p-1.5 rounded ${availabilityOnly === 'all' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600'}`}
                    >
                      All Items
                    </button>
                    <button
                      type="button"
                      onClick={() => setAvailabilityOnly('few-left')}
                      className={`w-full text-left p-1.5 rounded ${availabilityOnly === 'few-left' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600'}`}
                    >
                      Few Left / High Demand Only
                    </button>
                  </div>
                )}

              </div>

              {/* Apply Filters Button */}
              <div className="pt-2">
                <button
                  id="catalog-apply-filters-btn"
                  onClick={() => {
                    // Applied automatically via reactive states
                  }}
                  className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition active:scale-95 cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>

              {/* Support Links in Sidebar */}
              <div className="pt-6 border-t border-slate-200 space-y-3 text-xs text-slate-500">
                <a
                  href="#help"
                  className="flex items-center gap-2.5 hover:text-blue-600 transition"
                >
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                  <span>Help Center</span>
                </a>
                <a
                  href="#support"
                  className="flex items-center gap-2.5 hover:text-blue-600 transition"
                >
                  <Headphones className="w-4 h-4 text-slate-400" />
                  <span>Contact Support</span>
                </a>
              </div>

            </div>
          </aside>

          {/* Right Product Grid */}
          <main className="lg:col-span-3 space-y-6">
            
            {/* Header Title & Parsed Academic Query Badges */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Results for &quot;{searchQuery}&quot;
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {rankedAndFilteredProducts.length} verified academic materials matched
                  </p>
                </div>

                {/* Inline Search Modifier */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Refine search..."
                    className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Intelligent Academic Attributes Detected */}
              {(parsedSearch.detectedStage || parsedSearch.detectedCourse || parsedSearch.detectedStream || parsedSearch.detectedYearOrSemester) && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-xs">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-600" />
                    Detected:
                  </span>
                  {parsedSearch.detectedStage && (
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-semibold rounded-md border border-blue-200/60">
                      Stage: {parsedSearch.detectedStage}
                    </span>
                  )}
                  {parsedSearch.detectedCourse && (
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-semibold rounded-md border border-indigo-200/60">
                      Course: {parsedSearch.detectedCourse}
                    </span>
                  )}
                  {parsedSearch.detectedStream && (
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-semibold rounded-md border border-emerald-200/60">
                      Stream: {parsedSearch.detectedStream}
                    </span>
                  )}
                  {parsedSearch.detectedYearOrSemester && (
                    <span className="px-2 py-0.5 bg-amber-50 text-amber-800 font-semibold rounded-md border border-amber-200/60">
                      {parsedSearch.detectedYearOrSemester}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Products Grid */}
            {rankedAndFilteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
                <Search className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">No matching materials found</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try adjusting your filters or searching for standard course codes like &quot;10th Science&quot;, &quot;B.Tech CSE&quot;, &quot;B.Com Accounting&quot;, or &quot;MBBS Anatomy&quot;.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rankedAndFilteredProducts.map((product) => {
                  return (
                    <div
                      key={product.id}
                      id={`catalog-product-card-${product.id}`}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition flex flex-col group"
                    >
                      {/* Image Container with Badges */}
                      <div
                        onClick={() => onOpenProduct(product)}
                        className="relative h-52 bg-slate-100 overflow-hidden cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          referrerPolicy="no-referrer"
                        />

                        {/* Top Left Pills */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[80%]">
                          <span className="px-2.5 py-0.5 bg-white/95 backdrop-blur-sm text-slate-800 text-[11px] font-semibold rounded-md shadow-xs truncate">
                            {product.grades?.[0] || product.stage || 'Academic'}
                          </span>
                          <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[11px] font-semibold rounded-md shadow-xs truncate">
                            {product.subject || product.category}
                          </span>
                        </div>

                        {/* Top Right Special Badge & Wishlist Button */}
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                          {product.badge && (
                            <span className="px-2 py-0.5 bg-[#FFF1F2] border border-rose-200 text-rose-700 text-[11px] font-bold rounded-md shadow-xs">
                              {product.badge}
                            </span>
                          )}
                          {product.isStarterBundle && (
                            <span className="px-2 py-0.5 bg-emerald-600 text-white text-[11px] font-bold rounded-md shadow-xs">
                              Starter Kit
                            </span>
                          )}
                          {onToggleWishlist && (
                            <button
                              id={`wishlist-btn-catalog-${product.id}`}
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
                              aria-label="Save product for later"
                            >
                              <Heart
                                className={`w-4 h-4 transition ${
                                  wishlistProductIds.includes(product.id)
                                    ? 'fill-rose-500 text-rose-500 scale-110'
                                    : 'text-slate-500 hover:text-rose-600'
                                }`}
                              />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3
                            onClick={() => onOpenProduct(product)}
                            className="font-bold text-slate-900 text-base line-clamp-2 hover:text-blue-600 cursor-pointer transition min-h-[48px]"
                            title={product.name}
                          >
                            {product.name}
                          </h3>

                          {/* Brand & Verified */}
                          <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-600">
                            {product.isVerifiedBrand && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            )}
                            <span className="font-medium truncate">{product.brand}</span>
                          </div>

                          {/* Rating & Format */}
                          <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
                            <div className="flex items-center text-amber-500 font-semibold gap-1">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>{product.rating}</span>
                              <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                            </div>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-600 font-medium capitalize truncate">
                              {product.formatOrType}
                            </span>
                          </div>
                        </div>

                        {/* Price & Add to Cart Button */}
                        <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-100">
                          <span className="text-2xl font-bold text-blue-700">
                            {formatPrice(product)}
                          </span>
                          <button
                            id={`add-to-cart-catalog-${product.id}`}
                            onClick={() => onAddToCart(product)}
                            className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center shadow-sm hover:shadow transition cursor-pointer"
                            aria-label="Add to cart"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {rankedAndFilteredProducts.length > 0 && (
              <div className="flex items-center justify-center space-x-2 pt-10">
                <button
                  id="pagination-prev-btn"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentPage(1)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition ${
                    currentPage === 1
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  1
                </button>

                <button
                  onClick={() => setCurrentPage(2)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition ${
                    currentPage === 2
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  2
                </button>

                <button
                  onClick={() => setCurrentPage(3)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition ${
                    currentPage === 3
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  3
                </button>

                <span className="px-2 text-slate-400">...</span>

                <button
                  id="pagination-next-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </main>

        </div>
      </div>

    </div>
  );
};

