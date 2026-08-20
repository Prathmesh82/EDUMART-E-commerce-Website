import React, { useState } from 'react';
import { Product, WishlistItem } from '../../types';
import { 
  Heart, 
  ShoppingBag, 
  Trash2, 
  BookOpen, 
  ArrowRight, 
  Sparkles, 
  Star, 
  Check, 
  StickyNote, 
  Plus, 
  ExternalLink,
  ShieldCheck,
  Zap,
  RotateCcw
} from 'lucide-react';

interface StudentWishlistViewProps {
  wishlist: WishlistItem[];
  currency: 'USD' | 'INR';
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
  onAddAllToCart: () => void;
  onOpenProduct: (product: Product) => void;
  onNavigateToCatalog: () => void;
  onUpdateNote?: (productId: string, note: string) => void;
}

export const StudentWishlistView: React.FC<StudentWishlistViewProps> = ({
  wishlist,
  currency,
  onRemoveFromWishlist,
  onAddToCart,
  onMoveToCart,
  onAddAllToCart,
  onOpenProduct,
  onNavigateToCatalog,
  onUpdateNote
}) => {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useState<string>('');

  const filteredItems = wishlist.filter(item => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    return (
      item.product.name.toLowerCase().includes(q) ||
      item.product.subject?.toLowerCase().includes(q) ||
      item.product.category.toLowerCase().includes(q) ||
      item.notes?.toLowerCase().includes(q)
    );
  });

  const totalValueUSD = wishlist.reduce((acc, item) => acc + item.product.priceUSD, 0);
  const totalValueINR = wishlist.reduce((acc, item) => acc + item.product.priceINR, 0);

  const handleStartEditNote = (item: WishlistItem) => {
    setEditingNoteId(item.productId);
    setTempNote(item.notes || '');
  };

  const handleSaveNote = (productId: string) => {
    if (onUpdateNote) {
      onUpdateNote(productId, tempNote.trim());
    }
    setEditingNoteId(null);
  };

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 2000);
  };

  return (
    <div className="bg-slate-50/60 min-h-[80vh] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Breadcrumb & Title */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-50 rounded-full blur-3xl -z-0 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-rose-100/70 text-rose-600 rounded-xl">
                  <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                  Student Saved Items
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                My Academic Wishlist ({wishlist.length})
              </h1>
              <p className="text-sm text-slate-500 max-w-xl">
                Saved textbooks, lab supplies, and starter packages for upcoming semesters and exam preparation.
              </p>
            </div>

            {wishlist.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-2 md:pt-0">
                <div className="bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-2.5 text-right">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">Total Wishlist Value</span>
                  <span className="text-lg font-black text-slate-900">
                    {currency === 'USD' ? `$${totalValueUSD.toFixed(2)}` : `₹${totalValueINR.toLocaleString()}`}
                  </span>
                </div>

                <button
                  id="wishlist-add-all-btn"
                  onClick={onAddAllToCart}
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-blue-500/20 transition flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add All to Study Bag</span>
                </button>
              </div>
            )}
          </div>

          {/* Search bar inside wishlist if items > 2 */}
          {wishlist.length > 2 && (
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search saved textbooks, authors, or your custom notes..."
                className="w-full max-w-md bg-slate-50 border border-slate-200 text-xs sm:text-sm rounded-xl px-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              {searchFilter && (
                <button
                  onClick={() => setSearchFilter('')}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Clear
                </button>
              )}
            </div>
          )}
        </div>

        {/* Empty State */}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/90 max-w-lg mx-auto shadow-sm space-y-5">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-inner">
              <Heart className="w-8 h-8 stroke-[1.5]" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-900">Your wishlist is currently empty</h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Save syllabus textbooks, starter packages, and reference materials with the heart icon while exploring the catalog.
              </p>
            </div>

            <div className="pt-2">
              <button
                id="wishlist-explore-catalog-btn"
                onClick={onNavigateToCatalog}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-500/25 transition inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Syllabus Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 max-w-md mx-auto space-y-3">
            <p className="text-sm font-semibold text-slate-700">No saved items match &quot;{searchFilter}&quot;</p>
            <button
              onClick={() => setSearchFilter('')}
              className="text-xs text-blue-600 hover:underline font-bold"
            >
              Show all saved items
            </button>
          </div>
        ) : (
          /* Wishlist Items Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => {
              const product = item.product;
              const isAdded = justAddedId === product.id;
              const isEditing = editingNoteId === product.id;

              return (
                <div
                  key={product.id}
                  id={`wishlist-card-${product.id}`}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Image & Badges */}
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      
                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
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

                      {/* Remove from wishlist button */}
                      <button
                        id={`remove-wishlist-${product.id}`}
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="absolute top-2.5 right-2.5 p-2 bg-white/90 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-full shadow-sm backdrop-blur-sm transition"
                        title="Remove from saved items"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Rating pill */}
                      <div className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-md text-[11px] font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span>{product.rating}</span>
                        <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-blue-600 truncate max-w-[160px]">
                          {product.subject || product.brand}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          {product.formatOrType}
                        </span>
                      </div>

                      <h3
                        onClick={() => onOpenProduct(product)}
                        className="font-bold text-slate-900 text-sm hover:text-blue-600 transition cursor-pointer line-clamp-2 leading-snug"
                        title={product.name}
                      >
                        {product.name}
                      </h3>

                      {/* Notes Section for Student */}
                      <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100 text-xs">
                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              value={tempNote}
                              onChange={(e) => setTempNote(e.target.value)}
                              placeholder="e.g., Recommended by Prof. for Semester 3 finals"
                              className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 resize-none"
                              rows={2}
                            />
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => setEditingNoteId(null)}
                                className="px-2 py-1 text-[11px] text-slate-500 hover:text-slate-700"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveNote(product.id)}
                                className="px-2.5 py-1 text-[11px] bg-blue-600 text-white font-bold rounded-md"
                              >
                                Save Note
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-1.5 text-slate-600 text-[11px]">
                              <StickyNote className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                              <span className={item.notes ? 'text-slate-700 italic' : 'text-slate-400'}>
                                {item.notes || 'Add a study note...'}
                              </span>
                            </div>
                            <button
                              onClick={() => handleStartEditNote(item)}
                              className="text-[10px] text-blue-600 hover:underline font-bold shrink-0"
                            >
                              {item.notes ? 'Edit' : '+ Note'}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-4 pt-2 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium uppercase">Price</span>
                        <span className="text-base font-extrabold text-slate-900">
                          {currency === 'USD' ? `$${product.priceUSD.toFixed(2)}` : `₹${product.priceINR.toLocaleString()}`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onOpenProduct(product)}
                          className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                          title="View product details & reviews"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                        
                        <button
                          id={`wishlist-move-btn-${product.id}`}
                          onClick={() => onMoveToCart(product)}
                          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Move to Bag</span>
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
