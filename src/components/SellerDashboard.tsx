import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Package, 
  PlusSquare, 
  ClipboardList, 
  BarChart3, 
  MessageSquare, 
  HelpCircle, 
  Headphones, 
  UploadCloud, 
  ChevronDown, 
  Check, 
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Users,
  Eye,
  Trash2,
  Edit2,
  Sparkles
} from 'lucide-react';
import { EducationStage, Product, SellerProductForm, SellerOrder } from '../types';
import { CATEGORIES_LIST } from '../data/mockProducts';

interface SellerDashboardProps {
  products: Product[];
  onAddNewProduct: (newProduct: Product) => void;
  currency: 'USD' | 'INR';
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  products,
  onAddNewProduct,
  currency,
}) => {
  const [activeTab, setActiveTab] = useState<'add-product' | 'overview' | 'inventory' | 'orders' | 'analytics' | 'reviews'>('add-product');

  // Form State for Add Product
  const [form, setForm] = useState<SellerProductForm>({
    name: '',
    description: '',
    category: '',
    subject: '',
    grades: ['10th Standard'],
    stream: '',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    priceUSD: 19.99,
    priceINR: 499,
    brand: '',
    stockQuantity: 50,
    status: 'pending',
  });

  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>(
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
  );

  const gradeOptions = [
    '1st - 5th Primary',
    '6th - 10th Secondary',
    '11th & 12th Science',
    '11th & 12th Commerce',
    'Diploma / Polytechnic',
    'B.Tech / B.E.',
    'B.Sc / BCA',
    'B.Com / BBA',
    'Post Graduation',
  ];

  const presetImages = [
    { label: 'Science Textbook', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80' },
    { label: 'Calculator & Tech', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80' },
    { label: 'Geometry & Tools', url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80' },
    { label: 'Study Planner', url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80' },
    { label: 'Physics Lab', url: 'https://images.unsplash.com/photo-1584697964190-7bb5187e029c?auto=format&fit=crop&w=800&q=80' },
  ];

  const toggleGrade = (grade: string) => {
    setForm((prev) => {
      const exists = prev.grades.includes(grade);
      return {
        ...prev,
        grades: exists
          ? prev.grades.filter((g) => g !== grade)
          : [...prev.grades, grade],
      };
    });
  };

  const handleImageUploadSimulation = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      setImagePreviewUrl(objectUrl);
      setForm((prev) => ({ ...prev, image: objectUrl }));
    }
  };

  const handleSubmit = (e: React.FormEvent, isDraft = false) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert('Please enter a product name.');
      return;
    }

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: form.name,
      description: form.description || 'Verified academic study material with syllabus mapping.',
      category: (form.category as any) || 'Textbooks',
      subject: form.subject || 'General Studies',
      stage: 'Undergraduate',
      grades: form.grades.length > 0 ? form.grades : ['10th Standard'],
      stream: form.stream || 'General',
      brand: form.brand || 'EduBooks Verified Publisher',
      isVerifiedBrand: true,
      priceUSD: Number(form.priceUSD) || 15.00,
      priceINR: Number(form.priceINR) || 450,
      rating: 5.0,
      reviewsCount: 1,
      formatOrType: 'Print',
      stockQuantity: Number(form.stockQuantity) || 25,
      inStock: Number(form.stockQuantity) > 0,
      image: imagePreviewUrl,
      highlights: ['Curriculum standard compliant', 'Verified publisher original print'],
    };

    onAddNewProduct(newProd);
    setSubmissionSuccess(true);
    setTimeout(() => {
      setSubmissionSuccess(false);
      setActiveTab('inventory');
    }, 1800);
  };

  // Mock Seller Metrics
  const metrics = [
    { title: 'Total Sales', value: currency === 'USD' ? '$14,820' : '₹1,24,500', change: '+18.4%', icon: DollarSign },
    { title: 'Active Listings', value: `${products.length} Products`, change: '+3 new', icon: Package },
    { title: 'Student Views', value: '42,910', change: '+24%', icon: Eye },
    { title: 'Seller Rating', value: '4.9 ★', change: 'Top Rated', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Left Sidebar matching Image 6 */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sticky top-28 space-y-6 shadow-xs">
              
              {/* Header */}
              <div>
                <h2 className="text-xl font-bold text-blue-600 font-sans tracking-tight">
                  Seller Dashboard
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Manage your store
                </p>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1.5">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'overview'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('inventory')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'inventory'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Inventory</span>
                </button>

                {/* Add Product (Active tab matching Image 6) */}
                <button
                  onClick={() => setActiveTab('add-product')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'add-product'
                      ? 'bg-blue-600 text-white shadow-xs font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <PlusSquare className="w-4 h-4" />
                  <span>Add Product</span>
                </button>

                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'orders'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Orders</span>
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'analytics'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Analytics</span>
                </button>

                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === 'reviews'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Reviews</span>
                </button>
              </nav>

              {/* Sidebar Support Footer */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-500">
                <a href="#help" className="flex items-center gap-2.5 hover:text-blue-600 transition">
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                  <span>Help Center</span>
                </a>
                <a href="#support" className="flex items-center gap-2.5 hover:text-blue-600 transition">
                  <Headphones className="w-4 h-4 text-slate-400" />
                  <span>Contact Support</span>
                </a>
              </div>

            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-4 space-y-6">

            {/* TAB: ADD PRODUCT (Exact screen in Image 6) */}
            {activeTab === 'add-product' && (
              <div className="space-y-6">
                
                {/* Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                      Add New Product
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                      List educational materials on your storefront.
                    </p>
                  </div>

                  {/* Status Badge: PENDING APPROVAL */}
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FEF3C7] text-[#92400E] rounded-full text-xs font-bold uppercase tracking-wider self-start sm:self-auto border border-[#FDE68A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] animate-pulse" />
                    PENDING APPROVAL
                  </div>
                </div>

                {submissionSuccess && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm animate-in fade-in">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>
                      Product <strong>"{form.name}"</strong> successfully created and queued for listing approval! Redirecting to inventory...
                    </span>
                  </div>
                )}

                <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
                  
                  {/* Two Column Grid Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Left Column (Span 2) */}
                    <div className="lg:col-span-2 space-y-6">
                      
                      {/* Card: Basic Information */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                        <h3 className="text-base font-bold text-slate-900 font-sans pb-3 border-b border-slate-100">
                          Basic Information
                        </h3>

                        {/* Product Name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Product Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="seller-product-name-input"
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="e.g., Advanced Calculus 4th Edition"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>

                        {/* Description */}
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="block text-xs font-bold text-slate-700">
                              Description <span className="text-rose-500">*</span>
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                setForm((prev) => ({
                                  ...prev,
                                  description: `Official comprehensive edition designed for ${prev.grades.join(', ') || 'High School & College'} academic syllabus. Includes verified solved problems, chapter summary mind maps, and curriculum-aligned exercises.`,
                                }));
                              }}
                              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                            >
                              <Sparkles className="w-3 h-3" />
                              Auto-Generate Draft
                            </button>
                          </div>
                          <textarea
                            id="seller-description-input"
                            rows={4}
                            required
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            placeholder="Provide a detailed description of the educational value..."
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition resize-none"
                          />
                        </div>
                      </div>

                      {/* Card: Academic Classification */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
                        <h3 className="text-base font-bold text-slate-900 font-sans pb-3 border-b border-slate-100">
                          Academic Classification
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Category Dropdown */}
                          <div className="relative">
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">
                              Category <span className="text-rose-500">*</span>
                            </label>
                            <button
                              type="button"
                              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-left flex items-center justify-between text-slate-800 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                            >
                              <span className={form.category ? 'text-slate-900 font-medium' : 'text-slate-400'}>
                                {form.category || 'Select category'}
                              </span>
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            </button>

                            {categoryDropdownOpen && (
                              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-30 animate-in fade-in">
                                {CATEGORIES_LIST.map((cat) => (
                                  <button
                                    key={cat}
                                    type="button"
                                    onClick={() => {
                                      setForm({ ...form, category: cat });
                                      setCategoryDropdownOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50 text-slate-700 hover:text-blue-600 flex items-center justify-between"
                                  >
                                    <span>{cat}</span>
                                    {form.category === cat && <Check className="w-3.5 h-3.5 text-blue-600" />}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Subject */}
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">
                              Subject
                            </label>
                            <input
                              type="text"
                              value={form.subject}
                              onChange={(e) => setForm({ ...form, subject: e.target.value })}
                              placeholder="e.g., Mathematics"
                              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                            />
                          </div>
                        </div>

                        {/* Class / Grade (Pills in Image 6) */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Class/Grade <span className="text-slate-400 font-normal">(Select all that apply)</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {gradeOptions.map((grade) => {
                              const isSelected = form.grades.includes(grade);
                              return (
                                <button
                                  key={grade}
                                  type="button"
                                  onClick={() => toggleGrade(grade)}
                                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                                    isSelected
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {grade}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Stream / Curriculum */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Stream / Curriculum
                          </label>
                          <input
                            type="text"
                            value={form.stream}
                            onChange={(e) => setForm({ ...form, stream: e.target.value })}
                            placeholder="e.g., Science, Commerce, AP, IB"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>

                      </div>
                    </div>

                    {/* Right Column (Span 1) */}
                    <div className="space-y-6">
                      
                      {/* Card: Product Images */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                        <h3 className="text-base font-bold text-slate-900 font-sans pb-3 border-b border-slate-100">
                          Product Images
                        </h3>

                        {/* Drag and Drop Zone */}
                        <label className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition bg-slate-50/50 hover:bg-blue-50/20">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUploadSimulation}
                            className="hidden"
                          />
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                            <UploadCloud className="w-5 h-5" />
                          </div>
                          <p className="text-xs font-semibold text-slate-800">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            SVG, PNG, JPG or GIF (max. 800x400px)
                          </p>
                        </label>

                        {/* Image Preview & Quick Academic Presets */}
                        <div>
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Thumbnail Preview & Presets
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-16 rounded-xl border border-slate-200 overflow-hidden bg-slate-100 shrink-0">
                              <img
                                src={imagePreviewUrl}
                                alt="Preview"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <select
                                onChange={(e) => {
                                  setImagePreviewUrl(e.target.value);
                                  setForm((prev) => ({ ...prev, image: e.target.value }));
                                }}
                                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700"
                              >
                                {presetImages.map((p) => (
                                  <option key={p.label} value={p.url}>
                                    {p.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card: Sales Info */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                        <h3 className="text-base font-bold text-slate-900 font-sans pb-3 border-b border-slate-100">
                          Sales Info
                        </h3>

                        {/* Price */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Price <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 font-bold text-sm">
                              {currency === 'USD' ? '$' : '₹'}
                            </div>
                            <input
                              type="number"
                              step="0.01"
                              required
                              value={currency === 'USD' ? form.priceUSD : form.priceINR}
                              onChange={(e) => {
                                const val = parseFloat(e.target.value) || 0;
                                if (currency === 'USD') {
                                  setForm({ ...form, priceUSD: val, priceINR: Math.round(val * 83) });
                                } else {
                                  setForm({ ...form, priceINR: val, priceUSD: +(val / 83).toFixed(2) });
                                }
                              }}
                              placeholder="0.00"
                              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                            />
                          </div>
                        </div>

                        {/* Brand / Publisher */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Brand / Publisher
                          </label>
                          <input
                            type="text"
                            value={form.brand}
                            onChange={(e) => setForm({ ...form, brand: e.target.value })}
                            placeholder="e.g., Oxford University Press"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>

                        {/* Stock Quantity */}
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Stock Quantity <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="number"
                            required
                            min="0"
                            value={form.stockQuantity}
                            onChange={(e) => setForm({ ...form, stockQuantity: parseInt(e.target.value) || 0 })}
                            placeholder="0"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* Bottom Actions Bar matching Image 6 */}
                  <div className="pt-6 border-t border-slate-200 flex items-center justify-end space-x-4">
                    <button
                      type="button"
                      id="save-draft-btn"
                      onClick={(e) => handleSubmit(e, true)}
                      className="px-6 py-3 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition active:scale-95 cursor-pointer shadow-xs"
                    >
                      Save as Draft
                    </button>

                    <button
                      type="submit"
                      id="submit-approval-btn"
                      className="px-7 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold rounded-xl transition shadow-sm hover:shadow active:scale-95 cursor-pointer"
                    >
                      Submit for Approval
                    </button>
                  </div>

                </form>

              </div>
            )}

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Seller Overview</h1>
                  <p className="text-sm text-slate-500 mt-1">Real-time storefront performance & student engagement.</p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {metrics.map((m) => {
                    const Icon = m.icon;
                    return (
                      <div key={m.title} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                        <div className="flex items-center justify-between text-slate-500 mb-2">
                          <span className="text-xs font-semibold uppercase">{m.title}</span>
                          <Icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900">{m.value}</div>
                        <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">{m.change}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Add CTA */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold">List more academic materials</h3>
                    <p className="text-xs text-blue-100 mt-1">Examinations are coming up. Students are actively searching for Class 10 & 12 guides.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('add-product')}
                    className="px-5 py-2.5 bg-white text-blue-700 text-xs font-bold rounded-xl shadow hover:bg-blue-50 transition shrink-0"
                  >
                    + Add New Product
                  </button>
                </div>
              </div>
            )}

            {/* TAB: INVENTORY */}
            {activeTab === 'inventory' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Store Inventory</h1>
                    <p className="text-sm text-slate-500 mt-1">Manage, edit, or adjust stock for your educational catalogue.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('add-product')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition"
                  >
                    + Add Product
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <th className="p-4">Product</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Stock</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/60 transition">
                          <td className="p-4 flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-slate-200" />
                            <div>
                              <div className="font-semibold text-slate-900 line-clamp-1">{p.name}</div>
                              <div className="text-xs text-slate-400">{p.brand}</div>
                            </div>
                          </td>
                          <td className="p-4 text-xs text-slate-600">{p.category}</td>
                          <td className="p-4 font-bold text-slate-900">
                            {currency === 'USD' ? `$${p.priceUSD.toFixed(2)}` : `₹${p.priceINR}`}
                          </td>
                          <td className="p-4 text-xs">
                            <span className={`px-2 py-0.5 rounded-full font-bold ${p.stockQuantity > 10 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                              {p.stockQuantity} units
                            </span>
                          </td>
                          <td className="p-4 text-xs">
                            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-bold rounded-full">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Student Orders</h1>
                  <p className="text-sm text-slate-500 mt-1">Track pending shipments and fulfilled student requests.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800">4 New Orders Pending Dispatch</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Orders are packaged with EduMart verified academic stamp and standard courier tracking.
                  </p>
                </div>
              </div>
            )}

            {/* TAB: ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Academic Analytics</h1>
                  <p className="text-sm text-slate-500 mt-1">Insights on top searched boards, grades, and subjects.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <h4 className="font-bold text-slate-900 text-sm mb-4">Top Demand by Grade</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                          <span>Grade 10 (Board Exam Batch)</span>
                          <span className="font-bold">48%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full w-[48%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                          <span>Grade 11 & 12 Science (Physics/Math)</span>
                          <span className="font-bold">34%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-indigo-600 h-full w-[34%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                          <span>Undergrad / Engineering</span>
                          <span className="font-bold">18%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-purple-600 h-full w-[18%]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <h4 className="font-bold text-slate-900 text-sm mb-4">Category Revenue Split</h4>
                    <div className="space-y-2 text-xs text-slate-600">
                      <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                        <span>Calculators & Electronics</span>
                        <span className="font-bold text-blue-700">42%</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                        <span>Textbooks & Board Guides</span>
                        <span className="font-bold text-blue-700">36%</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                        <span>Stationery & Geometry Kits</span>
                        <span className="font-bold text-blue-700">22%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Student & Parent Reviews</h1>
                  <p className="text-sm text-slate-500 mt-1">Verified reviews from student buyers.</p>
                </div>
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900 text-sm">Aarav S. (Grade 10 Science)</div>
                      <span className="text-xs text-amber-500 font-bold">5.0 ★★★★★</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      "The NCERT Science book arrived in immaculate condition with genuine hologram seal. Very fast delivery before school term started!"
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900 text-sm">Priya M. (Engineering 1st Year)</div>
                      <span className="text-xs text-amber-500 font-bold">5.0 ★★★★★</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      "Scientific calculator fx-991EX works seamlessly for matrix and calculus exams. Great price compared to local stationery shops."
                    </p>
                  </div>
                </div>
              </div>
            )}

          </main>

        </div>
      </div>
    </div>
  );
};
