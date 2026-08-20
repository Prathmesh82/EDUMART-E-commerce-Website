import React, { useState, useEffect, useMemo } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { 
  StudentViewMode, 
  SellerViewMode, 
  Product, 
  CartItem, 
  AcademicProfile, 
  AppNotification,
  WishlistItem
} from './types';
import { INITIAL_PRODUCTS } from './data/mockProducts';
import { DEFAULT_ACADEMIC_PROFILE } from './data/educationHierarchy';
import { AuthScreen } from './components/auth/AuthScreen';
import { Forbidden403Screen } from './components/auth/Forbidden403Screen';
import { StudentHeader } from './components/student/StudentHeader';
import { StudentOrdersView } from './components/student/StudentOrdersView';
import { StudentProfileView } from './components/student/StudentProfileView';
import { StudentWishlistView } from './components/student/StudentWishlistView';
import { SellerHeader } from './components/seller/SellerHeader';
import { SellerDashboardView } from './components/seller/SellerDashboardView';
import { HomeScreen } from './components/HomeScreen';
import { CatalogScreen } from './components/CatalogScreen';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { api } from './utils/api';
import { 
  getStudentWishlist, 
  saveStudentWishlistItem, 
  removeStudentWishlistItem, 
  syncUserProfileToFirestore 
} from './firebase/config';
import { CheckCircle2, X } from 'lucide-react';

function AppContent() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Student State
  const [studentView, setStudentView] = useState<StudentViewMode>('student-home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [academicProfile, setAcademicProfile] = useState<AcademicProfile>(
    user?.academicProfile || DEFAULT_ACADEMIC_PROFILE
  );
  const [cart, setCart] = useState<CartItem[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([
    {
      id: INITIAL_PRODUCTS[1].id,
      productId: INITIAL_PRODUCTS[1].id,
      userId: user?.id || 'guest',
      product: INITIAL_PRODUCTS[1],
      addedAt: new Date(Date.now() - 86400000).toISOString(),
      notes: 'Required for next semester lab experiments'
    },
    {
      id: INITIAL_PRODUCTS[2].id,
      productId: INITIAL_PRODUCTS[2].id,
      userId: user?.id || 'guest',
      product: INITIAL_PRODUCTS[2],
      addedAt: new Date(Date.now() - 172800000).toISOString(),
      notes: 'Casio model recommended by faculty'
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('B.Tech CSE 2nd Year');
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>('All');
  const [studentNotifications, setStudentNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Order Dispatched!',
      message: 'Your B.Tech semester package has been shipped via DTDC (AWB: DTDC-IND-8829104).',
      timestamp: new Date().toISOString(),
      read: false,
      linkTo: 'orders',
    },
    {
      id: 'notif-2',
      title: 'Curriculum Update',
      message: 'New 2026 syllabus textbooks for 2nd Year are now in stock.',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: true,
      linkTo: 'catalog',
    },
  ]);

  // Seller State
  const [sellerView, setSellerView] = useState<SellerViewMode>('seller-dashboard');
  const [sellerNotifications, setSellerNotifications] = useState<AppNotification[]>([
    {
      id: 's-notif-1',
      title: 'New Student Order Placed',
      message: 'Order #EDM-772910 requires fulfillment for B.Tech CS Bundle.',
      timestamp: new Date().toISOString(),
      read: false,
      linkTo: 'orders',
    },
    {
      id: 's-notif-2',
      title: 'Low Stock Alert',
      message: 'Standard 10th CBSE Science Kit has less than 20 units remaining.',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: false,
      linkTo: 'products',
    },
  ]);

  // Global UI State
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [forbiddenState, setForbiddenState] = useState<{
    isForbidden: boolean;
    attemptedRoute?: string;
  }>({ isForbidden: false });

  // Load wishlist from Firebase/Local persistence when user changes
  useEffect(() => {
    if (isAuthenticated && user?.role === 'student') {
      getStudentWishlist(user.id).then((saved) => {
        if (saved && saved.length > 0) {
          setWishlist(saved);
        }
      }).catch((e) => {
        console.warn('Wishlist load fallback', e);
      });

      // Sync user profile to Firestore
      syncUserProfileToFirestore(user);
    }
  }, [isAuthenticated, user]);

  // Update academic profile when student user logs in or profile changes
  useEffect(() => {
    if (user?.academicProfile) {
      setAcademicProfile(user.academicProfile);
      setSearchQuery(user.academicProfile?.courseOrClass || 'B.Tech CSE');
    }
  }, [user]);

  // Fetch student or seller products
  useEffect(() => {
    if (isAuthenticated) {
      fetchCatalogProducts();
    }
  }, [isAuthenticated, user?.role]);

  const fetchCatalogProducts = async () => {
    try {
      if (user?.role === 'student') {
        const res = await api.student.getProducts();
        if (res.success && res.products) {
          setProducts(res.products);
        }
      }
    } catch (e) {
      console.log('Using local products fallback');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Student Cart handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added "${product.name}" to your Study Bag!`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Wishlist / Saved Items Handlers
  const wishlistProductIds = useMemo(() => {
    return wishlist.map((item) => item.product.id);
  }, [wishlist]);

  const handleToggleWishlist = async (product: Product) => {
    const isSaved = wishlistProductIds.includes(product.id);
    if (isSaved) {
      // Remove
      setWishlist((prev) => prev.filter((item) => item.product.id !== product.id));
      await removeStudentWishlistItem(user?.id, product.id);
      showToast(`Removed "${product.name}" from Saved Items.`);
    } else {
      // Add
      const newItem: WishlistItem = {
        id: product.id,
        productId: product.id,
        userId: user?.id || 'guest',
        product,
        addedAt: new Date().toISOString(),
        notes: ''
      };
      setWishlist((prev) => [newItem, ...prev.filter((i) => i.productId !== product.id)]);
      await saveStudentWishlistItem(user?.id, newItem);
      showToast(`Saved "${product.name}" for later!`);
    }
  };

  const handleRemoveFromWishlist = async (productId: string) => {
    const item = wishlist.find((i) => i.productId === productId);
    setWishlist((prev) => prev.filter((i) => i.productId !== productId));
    await removeStudentWishlistItem(user?.id, productId);
    if (item) {
      showToast(`Removed "${item.product.name}" from Saved Items.`);
    }
  };

  const handleMoveWishlistToCart = async (product: Product) => {
    handleAddToCart(product, 1);
    await handleRemoveFromWishlist(product.id);
  };

  const handleAddAllWishlistToCart = async () => {
    if (wishlist.length === 0) return;
    wishlist.forEach((item) => {
      handleAddToCart(item.product, 1);
    });
    // Remove all from wishlist
    for (const item of wishlist) {
      await removeStudentWishlistItem(user?.id, item.productId);
    }
    setWishlist([]);
    showToast(`Moved all ${wishlist.length} saved items into your Study Bag!`);
  };

  const handleUpdateWishlistNote = async (productId: string, note: string) => {
    setWishlist((prev) =>
      prev.map((item) => {
        if (item.productId === productId) {
          const updated = { ...item, notes: note };
          saveStudentWishlistItem(user?.id, updated);
          return updated;
        }
        return item;
      })
    );
    showToast('Saved item note updated!');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setStudentView('student-catalog');
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategoryTab(category);
    setSearchQuery(category);
    setStudentView('student-catalog');
  };

  const handleSelectAcademicProfile = (profile: AcademicProfile) => {
    setAcademicProfile(profile);
    setSearchQuery(profile?.courseOrClass || profile.label);
    showToast(`Active profile set to: ${profile.label}`);
  };

  const handleMarkStudentNotifRead = (id: string) => {
    setStudentNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkSellerNotifRead = (id: string) => {
    setSellerNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // RBAC Interceptor simulation for testing access boundaries
  const handleAttemptUnauthorizedAccess = (roleTarget: 'student' | 'seller') => {
    if (user?.role !== roleTarget) {
      setForbiddenState({
        isForbidden: true,
        attemptedRoute: `/${roleTarget}/restricted-admin-portal`,
      });
    }
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 1. Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-500">Initializing Role-Based Portal...</p>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated Screen (Login / Register / Role Choice)
  if (!isAuthenticated || !user) {
    return <AuthScreen />;
  }

  // 3. Forbidden 403 Access Attempt Screen
  if (forbiddenState.isForbidden) {
    return (
      <Forbidden403Screen
        requiredRole={user.role === 'student' ? 'seller' : 'student'}
        attemptedRoute={forbiddenState.attemptedRoute}
        onReturnToDashboard={() => setForbiddenState({ isForbidden: false })}
      />
    );
  }

  // 4. Role: SELLER / PUBLISHER PORTAL (Strictly zero student store / bag UI)
  if (user.role === 'seller') {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        
        {/* Toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-xs font-semibold animate-in fade-in border border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Dedicated Publisher Header */}
        <SellerHeader
          currentView={sellerView}
          onNavigate={(view) => setSellerView(view)}
          currency={currency}
          onToggleCurrency={() => setCurrency((prev) => (prev === 'USD' ? 'INR' : 'USD'))}
          notifications={sellerNotifications}
          onMarkNotificationRead={handleMarkSellerNotifRead}
        />

        {/* Seller Portal Workspace */}
        <main className="flex-1">
          <SellerDashboardView
            currentView={sellerView}
            onNavigate={(view) => setSellerView(view)}
            currency={currency}
          />
        </main>

        {/* Publisher Footer */}
        <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© 2026 EduMart Publisher & Merchant Network. Verified Institutional Access.</p>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="text-emerald-400 font-bold">● System Status: Operational</span>
              <span>Merchant Support: 1800-EDUMART-BIZ</span>
            </div>
          </div>
        </footer>

      </div>
    );
  }

  // 5. Role: STUDENT PORTAL (Dedicated student dashboard, syllabus selector, wishlist, orders, cart)
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-xs font-semibold animate-in fade-in border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Dedicated Student Header */}
      <StudentHeader
        currentView={studentView}
        onNavigate={(view) => setStudentView(view)}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        currency={currency}
        onToggleCurrency={() => setCurrency((prev) => (prev === 'USD' ? 'INR' : 'USD'))}
        activeNavTab={selectedCategoryTab}
        onSelectNavTab={(tab) => {
          setSelectedCategoryTab(tab);
          setSearchQuery(tab);
          setStudentView('student-catalog');
        }}
        notifications={studentNotifications}
        onMarkNotificationRead={handleMarkStudentNotifRead}
      />

      {/* Main Student Portal Router */}
      <main className="flex-1">
        {studentView === 'student-home' && (
          <HomeScreen
            products={products}
            academicProfile={academicProfile}
            onSelectAcademicProfile={handleSelectAcademicProfile}
            onSelectCategory={handleSelectCategory}
            onSearch={handleSearch}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onOpenProduct={(product) => setSelectedProduct(product)}
            onBecomeSeller={() => handleAttemptUnauthorizedAccess('seller')}
            onViewAllRecommended={() => {
              setSearchQuery(academicProfile?.courseOrClass || 'B.Tech CSE');
              setStudentView('student-catalog');
            }}
            currency={currency}
            wishlistProductIds={wishlistProductIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {studentView === 'student-catalog' && (
          <CatalogScreen
            products={products}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onOpenProduct={(product) => setSelectedProduct(product)}
            currency={currency}
            initialSearchQuery={searchQuery}
            selectedCategoryTab={selectedCategoryTab}
            onResetToHome={() => setStudentView('student-home')}
            wishlistProductIds={wishlistProductIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {studentView === 'student-wishlist' && (
          <StudentWishlistView
            wishlist={wishlist}
            currency={currency}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onMoveToCart={handleMoveWishlistToCart}
            onAddAllToCart={handleAddAllWishlistToCart}
            onOpenProduct={(product) => setSelectedProduct(product)}
            onNavigateToCatalog={() => setStudentView('student-catalog')}
            onUpdateNote={handleUpdateWishlistNote}
          />
        )}

        {studentView === 'student-orders' && (
          <StudentOrdersView
            currency={currency}
            onNavigateToCatalog={() => setStudentView('student-catalog')}
          />
        )}

        {studentView === 'student-profile' && (
          <StudentProfileView
            onProfileUpdated={(updatedProfile) => {
              setAcademicProfile(updatedProfile);
              setSearchQuery(updatedProfile?.courseOrClass || 'B.Tech CSE');
              showToast('Curriculum preferences updated!');
            }}
          />
        )}
      </main>

      {/* Student Footer */}
      <Footer
        onNavigate={(view) => {
          if (view === 'home') setStudentView('student-home');
          else if (view === 'catalog') setStudentView('student-catalog');
          else if (view === 'seller') handleAttemptUnauthorizedAccess('seller');
        }}
        onFilterCategory={handleSelectCategory}
      />

      {/* Student Study Bag / Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        currency={currency}
      />

      {/* Product Detail Modal with Reviews and Wishlist */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        currency={currency}
        wishlistProductIds={wishlistProductIds}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Student Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        currency={currency}
        onOrderComplete={() => {
          setCart([]);
          showToast('Academic order confirmed! Check My Orders for live tracking.');
          setStudentView('student-orders');
        }}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
