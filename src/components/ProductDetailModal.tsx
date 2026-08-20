import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  Star, 
  CheckCircle2, 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  BookOpen, 
  Award, 
  Share2,
  ThumbsUp,
  MessageSquare,
  Send,
  Sparkles,
  UserCheck,
  Check,
  Heart
} from 'lucide-react';
import { Product, ProductReview } from '../types';
import { getProductReviews, saveProductReview } from '../data/mockReviews';
import { useAuth } from '../context/AuthContext';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  currency: 'USD' | 'INR';
  wishlistProductIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

const RATING_DESCRIPTIONS = [
  'Select a rating',
  '1 Star — Needs Improvement / Syllabus Mismatch',
  '2 Stars — Fair / Limited Practice Problems',
  '3 Stars — Good / Standard Syllabus Content',
  '4 Stars — Very Good / Highly Recommended',
  '5 Stars — Outstanding / Must-Have for Exams!'
];

const PURPOSE_TAGS = [
  'Semester Exam Prep',
  'Class Notes & Coursework',
  'Self-Study & Conceptual',
  'Lab & Practical Practice',
  'Competitive Entrance Exam',
  'Quick Last-Minute Revision'
];

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  currency,
  wishlistProductIds = [],
  onToggleWishlist,
}) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews'>('overview');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [selectedStarFilter, setSelectedStarFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'helpful'>('newest');
  const [helpfulVotedIds, setHelpfulVotedIds] = useState<Set<string>>(new Set());

  // Write a review form state
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewerName, setReviewerName] = useState<string>('');
  const [academicLevel, setAcademicLevel] = useState<string>('');
  const [reviewTitle, setReviewTitle] = useState<string>('');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [selectedPurpose, setSelectedPurpose] = useState<string>('Semester Exam Prep');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Load reviews when product changes
  useEffect(() => {
    if (product) {
      const loaded = getProductReviews(product.id);
      setReviews(loaded);
      setActiveTab('overview');
      setIsWritingReview(false);
      setFormSubmitted(false);
      setFormError(null);
      setQuantity(1);

      // Pre-fill reviewer details from auth if available
      if (user) {
        setReviewerName(user.name || '');
        const studentCourse = user.academicProfile?.courseOrClass || '';
        const studentYear = user.academicProfile?.year ? ` • ${user.academicProfile.year}` : '';
        setAcademicLevel(studentCourse ? `${studentCourse}${studentYear}` : 'Verified Student');
      } else {
        setReviewerName('');
        setAcademicLevel('Student');
      }
    }
  }, [product, user]);

  if (!product) return null;

  const price = currency === 'USD' ? product.priceUSD : product.priceINR;

  const formatPrice = (amount: number) => {
    if (currency === 'USD') return `$${amount.toFixed(2)}`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Calculate dynamic rating and stats
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return product.rating;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return Number((total / reviews.length).toFixed(1));
  }, [reviews, product.rating]);

  const ratingCounts = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      if (counts[r.rating] !== undefined) {
        counts[r.rating]++;
      }
    });
    return counts;
  }, [reviews]);

  // Filter and sort reviews
  const filteredAndSortedReviews = useMemo(() => {
    let list = [...reviews];

    if (selectedStarFilter !== null) {
      list = list.filter((r) => r.rating === selectedStarFilter);
    }

    if (sortBy === 'newest') {
      // Keep natural order or created time
      return list;
    } else if (sortBy === 'highest') {
      return list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'helpful') {
      return list.sort((a, b) => b.helpfulCount - a.helpfulCount);
    }
    return list;
  }, [reviews, selectedStarFilter, sortBy]);

  const handleToggleHelpful = (reviewId: string) => {
    if (helpfulVotedIds.has(reviewId)) return;

    setHelpfulVotedIds(prev => new Set([...prev, reviewId]));
    setReviews(prev =>
      prev.map(r => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      setFormError('Please enter both a review headline and detailed comment.');
      return;
    }

    if (userRating < 1 || userRating > 5) {
      setFormError('Please select a star rating from 1 to 5.');
      return;
    }

    const newReview: ProductReview = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userId: user?.id,
      userName: reviewerName.trim() || 'Anonymous Student',
      userRole: 'student',
      academicLevel: academicLevel.trim() || 'Verified Student',
      rating: userRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      helpfulCount: 0,
      verifiedPurchase: true,
      createdAt: 'Just now',
      recommendedUse: selectedPurpose
    };

    const updated = saveProductReview(product.id, newReview);
    setReviews(updated);
    setFormSubmitted(true);
    setFormError(null);
    setReviewTitle('');
    setReviewComment('');
    
    // Auto collapse form after brief delay
    setTimeout(() => {
      setIsWritingReview(false);
      setFormSubmitted(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl z-10 border border-slate-200 flex flex-col">
        
        {/* Header with Navigation Tabs & Close */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <button
              id="modal-tab-overview"
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Overview & Specs</span>
            </button>

            <button
              id="modal-tab-reviews"
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'reviews'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>Student Reviews ({reviews.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onToggleWishlist && (
              <button
                id="modal-wishlist-header-btn"
                onClick={() => onToggleWishlist(product)}
                className={`p-2 rounded-full border transition cursor-pointer ${
                  wishlistProductIds.includes(product.id)
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-slate-50 text-slate-600 hover:text-rose-600 hover:bg-rose-50 border-slate-200'
                }`}
                title={wishlistProductIds.includes(product.id) ? 'Remove from Saved' : 'Save for later'}
                aria-label="Save for later"
              >
                <Heart className={`w-4 h-4 ${wishlistProductIds.includes(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            )}
            <button
              id="modal-share-btn"
              onClick={handleShare}
              className="p-2 rounded-full bg-slate-50 text-slate-600 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 transition"
              title="Share Study Material"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body Content */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-8">
          
          {/* ==================================================================== */}
          {/* TAB 1: PRODUCT OVERVIEW & DETAILS */}
          {/* ==================================================================== */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              
              {/* Left Column: Image & Badges */}
              <div className="space-y-4">
                <div className="relative bg-slate-50 p-8 flex items-center justify-center rounded-2xl border border-slate-100 min-h-[300px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-72 w-full object-contain drop-shadow-md rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-lg shadow-2xs">
                      {product.badge}
                    </span>
                  )}
                  {product.isStarterBundle && (
                    <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold rounded-lg flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" /> Starter Kit Bundle
                    </span>
                  )}
                </div>

                {/* Quick Trust Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">Priority Delivery</p>
                      <p className="text-[10px] text-slate-500">2-3 days direct to campus</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">Syllabus Certified</p>
                      <p className="text-[10px] text-slate-500">100% genuine syllabus copy</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Title, Rating, Price, Specs & Add to Bag */}
              <div className="space-y-5">
                <div>
                  {/* Category & Grades */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs mb-2">
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-md border border-blue-100">
                      {product.category}
                    </span>
                    {product.grades?.map((g) => (
                      <span key={g} className="px-2 py-0.5 bg-slate-100 text-slate-700 font-medium rounded-md">
                        {g}
                      </span>
                    ))}
                    {product.board && (
                      <span className="px-2 py-0.5 bg-purple-50 text-purple-700 font-medium rounded-md border border-purple-100">
                        {product.board}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    {product.name}
                  </h2>

                  {/* Publisher / Brand & Rating trigger */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-2">
                    <div className="flex items-center gap-1 font-semibold text-slate-800">
                      {product.isVerifiedBrand && (
                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      )}
                      <span>{product.brand}</span>
                    </div>
                    <span>•</span>
                    
                    {/* Clickable Star Rating Pill that navigates to reviews */}
                    <button
                      id="modal-overview-reviews-pill"
                      onClick={() => setActiveTab('reviews')}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold hover:bg-amber-100 transition cursor-pointer group"
                      title="View all student reviews"
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{averageRating}</span>
                      <span className="text-amber-700 font-normal">({reviews.length} student reviews)</span>
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-blue-600">
                    {formatPrice(price)}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    (Inclusive of all academic taxes)
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {product.description}
                </p>

                {/* Key Syllabus Highlights */}
                {product.highlights && product.highlights.length > 0 && (
                  <div className="space-y-2 bg-slate-50/80 p-3.5 rounded-xl border border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      Curriculum & Textbook Highlights:
                    </span>
                    <ul className="text-xs text-slate-600 space-y-1.5">
                      {product.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Student Feedback Preview Strip */}
                <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                      Student Feedback
                    </span>
                    <button
                      onClick={() => {
                        setActiveTab('reviews');
                        setIsWritingReview(true);
                      }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 transition"
                    >
                      + Write a Review
                    </button>
                  </div>
                  {reviews.length > 0 ? (
                    <div className="text-xs text-slate-600 italic line-clamp-2">
                      &quot;{reviews[0].comment}&quot; — <span className="font-semibold not-italic text-slate-800">{reviews[0].userName}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">No student reviews yet. Be the first to share your thoughts!</p>
                  )}
                </div>

                {/* Quantity & Add to Cart Section */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                      <button
                        id="modal-qty-decrement-btn"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 rounded-lg bg-white text-slate-700 font-bold hover:bg-slate-100 transition flex items-center justify-center shadow-2xs cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-slate-900">
                        {quantity}
                      </span>
                      <button
                        id="modal-qty-increment-btn"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-white text-slate-700 font-bold hover:bg-slate-100 transition flex items-center justify-center shadow-2xs cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      id="modal-add-to-cart-btn"
                      onClick={() => {
                        onAddToCart(product, quantity);
                        onClose();
                      }}
                      className="flex-1 py-3.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-xl transition shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Study Bag</span>
                    </button>

                    {onToggleWishlist && (
                      <button
                        id="modal-wishlist-action-btn"
                        onClick={() => onToggleWishlist(product)}
                        className={`px-4 py-3.5 rounded-xl border font-semibold text-sm transition flex items-center gap-2 cursor-pointer ${
                          wishlistProductIds.includes(product.id)
                            ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200'
                        }`}
                        title={wishlistProductIds.includes(product.id) ? 'Remove from Saved' : 'Save for later'}
                      >
                        <Heart className={`w-4 h-4 ${wishlistProductIds.includes(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                        <span className="hidden sm:inline">
                          {wishlistProductIds.includes(product.id) ? 'Saved' : 'Save'}
                        </span>
                      </button>
                    )}
                  </div>

                  {copied && (
                    <p className="text-[11px] text-center text-emerald-600 font-medium animate-pulse">
                      Product link copied to clipboard!
                    </p>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* ==================================================================== */}
          {/* TAB 2: STUDENT STAR RATINGS & REVIEWS SYSTEM */}
          {/* ==================================================================== */}
          {activeTab === 'reviews' && (
            <div className="space-y-8 animate-in fade-in duration-150">
              
              {/* Ratings Summary Header Card */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50/40 rounded-3xl p-6 sm:p-8 border border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Big Rating Score */}
                  <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-slate-200/80 pb-6 md:pb-0 md:pr-6">
                    <div className="text-5xl font-extrabold text-slate-900 tracking-tight">
                      {averageRating}
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400 my-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-5 h-5 ${
                            star <= Math.round(averageRating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      Based on {reviews.length} verified student reviews
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/70 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>98% Recommended for Coursework</span>
                    </div>
                  </div>

                  {/* 5-Star Distribution Bars */}
                  <div className="md:col-span-5 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const count = ratingCounts[star] || 0;
                      const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                      return (
                        <button
                          key={star}
                          onClick={() => setSelectedStarFilter(selectedStarFilter === star ? null : star)}
                          className={`w-full flex items-center gap-2 text-xs py-0.5 px-1.5 rounded-md hover:bg-slate-100/80 transition cursor-pointer text-left ${
                            selectedStarFilter === star ? 'bg-blue-100 font-bold' : 'text-slate-600'
                          }`}
                        >
                          <span className="w-12 text-slate-600 font-semibold">{star} Stars</span>
                          <div className="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-400 rounded-full transition-all duration-300"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="w-8 text-right text-slate-400 font-medium">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Action to Write Review */}
                  <div className="md:col-span-3 flex flex-col items-center md:items-end justify-center">
                    <button
                      id="modal-open-write-review-btn"
                      onClick={() => setIsWritingReview(!isWritingReview)}
                      className="w-full sm:w-auto px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-blue-600/20 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{isWritingReview ? 'Close Feedback Form' : 'Write a Student Review'}</span>
                    </button>
                    <p className="text-[11px] text-slate-400 text-center md:text-right mt-2">
                      Share syllabus insights with fellow students
                    </p>
                  </div>

                </div>
              </div>

              {/* Interactive "Write a Review" Form */}
              {isWritingReview && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-lg space-y-5 animate-in slide-in-from-top-4 duration-200">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                        Leave Student Feedback on &quot;{product.name}&quot;
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Your feedback guides classmates, professors, and future students.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsWritingReview(false)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {formSubmitted ? (
                    <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2 animate-in zoom-in-95 duration-150">
                      <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold text-emerald-900">Thank You for Your Feedback!</h4>
                      <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                        Your review has been verified and published to help your fellow students prepare effectively.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      
                      {formError && (
                        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700">
                          {formError}
                        </div>
                      )}

                      {/* Interactive 5-Star Selector */}
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wider">
                          Your Overall Rating <span className="text-rose-500">*</span>
                        </label>
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 p-2 rounded-xl">
                            {[1, 2, 3, 4, 5].map((star) => {
                              const activeStar = hoverRating !== null ? hoverRating : userRating;
                              return (
                                <button
                                  key={star}
                                  type="button"
                                  id={`review-star-btn-${star}`}
                                  onMouseEnter={() => setHoverRating(star)}
                                  onMouseLeave={() => setHoverRating(null)}
                                  onClick={() => setUserRating(star)}
                                  className="p-1 text-slate-300 hover:text-amber-400 hover:scale-110 transition cursor-pointer"
                                  title={`${star} Stars`}
                                >
                                  <Star
                                    className={`w-6 h-6 transition ${
                                      star <= activeStar
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-slate-300'
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg">
                            {RATING_DESCRIPTIONS[hoverRating !== null ? hoverRating : userRating]}
                          </span>
                        </div>
                      </div>

                      {/* Student Details: Name & Academic Level */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1">
                            Your Name / Alias
                          </label>
                          <input
                            id="review-author-name-input"
                            type="text"
                            value={reviewerName}
                            onChange={(e) => setReviewerName(e.target.value)}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1">
                            Academic Level & Branch / Board
                          </label>
                          <input
                            id="review-academic-level-input"
                            type="text"
                            value={academicLevel}
                            onChange={(e) => setAcademicLevel(e.target.value)}
                            placeholder="e.g. B.Tech CSE 2nd Year or 10th CBSE"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>

                      {/* Recommended Purpose Tags */}
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1.5">
                          Best Recommended For:
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {PURPOSE_TAGS.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setSelectedPurpose(tag)}
                              className={`text-xs px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                                selectedPurpose === tag
                                  ? 'bg-blue-600 border-blue-600 text-white font-bold shadow-2xs'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Headline / Title */}
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">
                          Review Headline <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="review-headline-input"
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="e.g. Comprehensive problem sets, perfect for semester 3 theory & lab exams"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          required
                        />
                      </div>

                      {/* Detailed Comment */}
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">
                          Detailed Student Feedback & Comments <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          id="review-comment-textarea"
                          rows={3}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Share your experience: Did this match your university syllabus? How clear are explanations, diagrams, step-by-step proofs, or stationery quality?"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed"
                          required
                        />
                      </div>

                      {/* Submit Action */}
                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsWritingReview(false)}
                          className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          id="submit-student-review-btn"
                          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Verified Review</span>
                        </button>
                      </div>

                    </form>
                  )}
                </div>
              )}

              {/* Reviews List & Controls */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      All Verified Student Reviews ({filteredAndSortedReviews.length})
                    </h3>
                    {selectedStarFilter !== null && (
                      <button
                        onClick={() => setSelectedStarFilter(null)}
                        className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
                      >
                        (Clear {selectedStarFilter}★ Filter)
                      </button>
                    )}
                  </div>

                  {/* Sort Controls */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 font-medium">Sort by:</span>
                    <select
                      id="reviews-sort-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-600 text-xs"
                    >
                      <option value="newest">Most Recent</option>
                      <option value="highest">Highest Rating</option>
                      <option value="helpful">Most Helpful</option>
                    </select>
                  </div>
                </div>

                {/* Review Cards */}
                {filteredAndSortedReviews.length > 0 ? (
                  <div className="space-y-4">
                    {filteredAndSortedReviews.map((rev) => {
                      const isVoted = helpfulVotedIds.has(rev.id);
                      return (
                        <div
                          key={rev.id}
                          className="bg-slate-50/70 hover:bg-slate-50 rounded-2xl p-5 border border-slate-200 transition space-y-3"
                        >
                          {/* Reviewer Header */}
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              {/* Avatar */}
                              <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-2xs shrink-0">
                                {rev.userName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-slate-900">
                                    {rev.userName}
                                  </span>
                                  {rev.verifiedPurchase && (
                                    <span className="inline-flex items-center gap-0.5 px-2 py-0.2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold">
                                      <CheckCircle2 className="w-2.5 h-2.5" />
                                      Verified Student
                                    </span>
                                  )}
                                </div>
                                <span className="text-[11px] text-slate-500 font-medium block">
                                  {rev.academicLevel || 'Student'} • {rev.createdAt}
                                </span>
                              </div>
                            </div>

                            {/* Stars */}
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {/* Review Title */}
                          {rev.title && (
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                              {rev.title}
                            </h4>
                          )}

                          {/* Review Comment */}
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {rev.comment}
                          </p>

                          {/* Footer with Purpose Tag & Helpful Button */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/60 text-xs">
                            {rev.recommendedUse && (
                              <span className="px-2.5 py-0.5 rounded-md bg-blue-50/80 border border-blue-100 text-blue-700 text-[10px] font-semibold">
                                Recommended for: {rev.recommendedUse}
                              </span>
                            )}

                            {/* Helpful vote button */}
                            <button
                              id={`helpful-review-btn-${rev.id}`}
                              onClick={() => handleToggleHelpful(rev.id)}
                              disabled={isVoted}
                              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition text-[11px] cursor-pointer ${
                                isVoted
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-bold'
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                              }`}
                            >
                              <ThumbsUp className={`w-3 h-3 ${isVoted ? 'fill-emerald-600 text-emerald-600' : ''}`} />
                              <span>{isVoted ? 'Helpful (' + rev.helpfulCount + ')' : 'Helpful (' + rev.helpfulCount + ')'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-200 space-y-3">
                    <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-800">No matching reviews found</h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      {selectedStarFilter !== null
                        ? `There are no reviews with ${selectedStarFilter} stars yet.`
                        : 'Be the first student to review this textbook and help your peers!'}
                    </p>
                    <button
                      onClick={() => setIsWritingReview(true)}
                      className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition"
                    >
                      Write First Review
                    </button>
                  </div>
                )}

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
