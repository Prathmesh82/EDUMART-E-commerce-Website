import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Layers, 
  PlusCircle, 
  Package, 
  DollarSign, 
  Settings, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Edit3, 
  Search, 
  Filter, 
  Sparkles,
  ArrowUpRight,
  Store,
  UploadCloud,
  ChevronDown
} from 'lucide-react';
import { Product, SellerViewMode, EducationStage, SellerProductForm } from '../../types';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { SellerOrdersManagementView } from './SellerOrdersManagementView';
import { SellerSalesView } from './SellerSalesView';
import { SellerProfileView } from './SellerProfileView';
import { EDUCATION_STAGES } from '../../data/educationHierarchy';

interface SellerDashboardViewProps {
  currentView: SellerViewMode;
  onNavigate: (view: SellerViewMode) => void;
  currency: 'USD' | 'INR';
}

export const SellerDashboardView: React.FC<SellerDashboardViewProps> = ({
  currentView,
  onNavigate,
  currency,
}) => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [productSearch, setProductSearch] = useState('');
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [tempStock, setTempStock] = useState<number>(0);
  const [tempPrice, setTempPrice] = useState<number>(0);

  // Add Product Form State
  const [addForm, setAddForm] = useState<SellerProductForm>({
    name: '',
    description: '',
    category: 'Textbooks',
    subject: 'Computer Science',
    stage: 'Undergraduate',
    grades: ['B.Tech / B.E.'],
    stream: 'Computer Science',
    board: 'AICTE / University',
    yearOrSem: '2nd Year',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    priceUSD: 19.99,
    priceINR: 599,
    brand: user?.sellerProfile?.storeName || 'EduMart Verified Publisher',
    stockQuantity: 60,
    formatOrType: 'Paperback',
    highlights: [
      'Aligned with latest 2026 university syllabus',
      'Includes chapter-wise problem sets and exam solutions'
    ],
    status: 'active'
  });

  const [formSuccessMsg, setFormSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dashRes, prodRes] = await Promise.all([
        api.seller.getDashboard(),
        api.seller.getProducts()
      ]);
      if (dashRes.success) setDashboardData(dashRes);
      if (prodRes.success) setProducts(prodRes.products);
    } catch (e) {
      console.error('Error loading seller data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (productId: string) => {
    try {
      const res = await api.seller.updateStockAndPrice(productId, tempStock, tempPrice);
      if (res.success) {
        setProducts(prev => prev.map(p => p.id === productId ? { ...p, stockQuantity: tempStock, priceINR: tempPrice, priceUSD: Math.round((tempPrice / 30) * 100) / 100 } : p));
        setEditingStockId(null);
      }
    } catch (e) {
      console.error('Failed to update stock:', e);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to remove this product from the marketplace?')) return;
    try {
      const res = await api.seller.deleteProduct(productId);
      if (res.success) {
        setProducts(prev => prev.filter(p => p.id !== productId));
      }
    } catch (e) {
      console.error('Failed to delete product:', e);
    }
  };

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormSuccessMsg(null);

    try {
      const res = await api.seller.createProduct(addForm);
      if (res.success) {
        setProducts(prev => [res.product, ...prev]);
        setFormSuccessMsg('Product listed successfully on EduMart student marketplace!');
        setTimeout(() => {
          onNavigate('seller-products');
        }, 1500);
      }
    } catch (e: any) {
      alert(e.message || 'Failed to list product');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Subview Rendering
  if (currentView === 'seller-orders') {
    return <SellerOrdersManagementView currency={currency} />;
  }

  if (currentView === 'seller-sales') {
    return <SellerSalesView currency={currency} />;
  }

  if (currentView === 'seller-profile') {
    return <SellerProfileView />;
  }

  if (currentView === 'seller-add-product') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <PlusCircle className="w-8 h-8 text-indigo-900" />
            <span>Publish New Academic Listing</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Map textbook syllabus, starter kit bundles, or lab tools to specific education levels (1st Standard to Post-Graduation).
          </p>
        </div>

        {formSuccessMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{formSuccessMsg}</span>
          </div>
        )}

        <form onSubmit={handleAddProductSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Product Title</label>
              <input
                type="text"
                required
                value={addForm.name}
                onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                placeholder="e.g. Operating Systems: Three Easy Pieces (Indian Edition) or 10th CBSE Science Kit"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Product Category</label>
              <select
                value={addForm.category}
                onChange={(e) => setAddForm({ ...addForm, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
              >
                <option value="Textbooks">Textbooks</option>
                <option value="Starter Kits">Starter Kits & Bundles</option>
                <option value="Exam Prep Guides">Exam Prep Guides</option>
                <option value="Stationery">Stationery & Notebooks</option>
                <option value="Calculators & Electronics">Calculators & Electronics</option>
                <option value="Lab Essentials">Lab Essentials</option>
                <option value="Question Banks">Question Banks</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Subject / Discipline</label>
              <input
                type="text"
                required
                value={addForm.subject}
                onChange={(e) => setAddForm({ ...addForm, subject: e.target.value })}
                placeholder="e.g. Computer Science, Physics, Accountancy"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>

          {/* Academic Level Mapping */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-4">
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
              Academic Stage & Curriculum Target
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Education Stage</label>
                <select
                  value={addForm.stage}
                  onChange={(e) => setAddForm({ ...addForm, stage: e.target.value as EducationStage })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                >
                  {EDUCATION_STAGES.map(st => (
                    <option key={st.id} value={st.id}>{st.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Target Class / Degree</label>
                <input
                  type="text"
                  value={addForm.grades[0] || ''}
                  onChange={(e) => setAddForm({ ...addForm, grades: [e.target.value] })}
                  placeholder="e.g. B.Tech / B.E. or 10th Standard"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Stream / Specialization</label>
                <input
                  type="text"
                  value={addForm.stream}
                  onChange={(e) => setAddForm({ ...addForm, stream: e.target.value })}
                  placeholder="e.g. Computer Science, Science PCM"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                />
              </div>
            </div>
          </div>

          {/* Pricing and Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Price (INR ₹)</label>
              <input
                type="number"
                required
                value={addForm.priceINR}
                onChange={(e) => setAddForm({ 
                  ...addForm, 
                  priceINR: Number(e.target.value),
                  priceUSD: Math.round((Number(e.target.value) / 30) * 100) / 100
                })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Price (USD $)</label>
              <input
                type="number"
                step="0.01"
                value={addForm.priceUSD}
                onChange={(e) => setAddForm({ ...addForm, priceUSD: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Available Stock (Units)</label>
              <input
                type="number"
                required
                value={addForm.stockQuantity}
                onChange={(e) => setAddForm({ ...addForm, stockQuantity: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Product Cover Image URL</label>
            <input
              type="url"
              required
              value={addForm.image}
              onChange={(e) => setAddForm({ ...addForm, image: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description & Syllabus Coverage</label>
            <textarea
              rows={3}
              required
              value={addForm.description}
              onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
              placeholder="Describe curriculum mapping, chapters included, edition, and problem sets..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigate('seller-products')}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-7 py-2.5 bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-bold rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isSubmitting ? 'Publishing...' : 'Publish Listing to Students'}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Dashboard Overview or Inventory
  const isDashboardView = currentView === 'seller-dashboard';

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.subject.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Banner */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Store className="w-8 h-8 text-indigo-900" />
            <span>{isDashboardView ? 'Publisher Dashboard & Operations' : 'Inventory & Listings Management'}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {user?.sellerProfile?.storeName || 'Scholastic Academic Publishing'} • Verified Publisher Partner
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            id="seller-btn-add-listing"
            onClick={() => onNavigate('seller-add-product')}
            className="px-4 py-2.5 bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Listing</span>
          </button>
        </div>
      </div>

      {/* KPI Cards (in Dashboard view) */}
      {isDashboardView && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-8">
          
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider">Gross Sales</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">
              {currency === 'USD' ? `$${Math.round((dashboardData?.kpis?.totalRevenueINR || 148500) / 30)}` : `₹${(dashboardData?.kpis?.totalRevenueINR || 148500).toLocaleString()}`}
            </div>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">
              +18% from last month
            </span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider">Active Listings</span>
              <Layers className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">
              {products.length}
            </div>
            <span className="text-[10px] text-slate-500 mt-1 inline-block">
              Across all educational stages
            </span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs cursor-pointer hover:border-indigo-400 transition" onClick={() => onNavigate('seller-orders')}>
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider">Orders to Dispatch</span>
              <Package className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">
              {dashboardData?.kpis?.pendingOrdersCount || 1}
            </div>
            <span className="text-[10px] text-amber-600 font-bold mt-1 inline-block">
              Click to fulfill orders →
            </span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider">Store Rating</span>
              <Sparkles className="w-4 h-4 text-indigo-900" />
            </div>
            <div className="text-2xl font-black text-slate-900">
              4.9 / 5.0
            </div>
            <span className="text-[10px] text-slate-500 mt-1 inline-block">
              From 1,480 student reviews
            </span>
          </div>

        </div>
      )}

      {/* Inventory & Products Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Table Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-900" />
            <h3 className="text-sm font-bold text-slate-900">
              Published Educational Listings ({filteredProducts.length})
            </h3>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              placeholder="Search listings by title, subject..."
              className="w-full pl-10 pr-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Item Details</th>
                <th className="px-6 py-4">Category & Stage</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredProducts.map((p) => {
                const isEditing = editingStockId === p.id;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition">
                    
                    {/* Item */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div className="max-w-xs">
                          <p className="font-bold text-slate-900 truncate">{p.name}</p>
                          <p className="text-[11px] text-slate-400 truncate">{p.subject} • {p.brand}</p>
                        </div>
                      </div>
                    </td>

                    {/* Category & Stage */}
                    <td className="px-6 py-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-900 font-bold text-[11px] mb-1">
                        {p.category}
                      </span>
                      <p className="text-[10px] text-slate-500 font-semibold">
                        Stage: {p.stage} ({p.grades?.[0] || 'All'})
                      </p>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={tempPrice}
                          onChange={(e) => setTempPrice(Number(e.target.value))}
                          className="w-20 px-2 py-1 bg-white border border-slate-300 rounded text-xs font-bold"
                        />
                      ) : (
                        <span className="font-extrabold text-slate-900">
                          {currency === 'USD' ? `$${p.priceUSD}` : `₹${p.priceINR}`}
                        </span>
                      )}
                    </td>

                    {/* Stock Level */}
                    <td className="px-6 py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={tempStock}
                          onChange={(e) => setTempStock(Number(e.target.value))}
                          className="w-16 px-2 py-1 bg-white border border-slate-300 rounded text-xs font-bold"
                        />
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <span className={`font-bold ${p.stockQuantity < 30 ? 'text-amber-600' : 'text-slate-800'}`}>
                            {p.stockQuantity} units
                          </span>
                          {p.stockQuantity < 30 && (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" title="Low Stock" />
                          )}
                        </div>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Live in Store
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStockUpdate(p.id)}
                            className="px-2.5 py-1 bg-indigo-900 text-white rounded text-[11px] font-bold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingStockId(null)}
                            className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[11px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingStockId(p.id);
                              setTempStock(p.stockQuantity);
                              setTempPrice(p.priceINR);
                            }}
                            className="p-1.5 text-slate-500 hover:text-indigo-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                            title="Quick Edit Stock & Price"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                            title="Remove Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
