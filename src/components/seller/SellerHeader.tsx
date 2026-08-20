import React, { useState } from 'react';
import { 
  Store, 
  Package, 
  PlusCircle, 
  BarChart3, 
  Settings, 
  Bell, 
  LogOut, 
  ChevronDown, 
  ShieldCheck, 
  Layers, 
  FileSpreadsheet,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { EduMartLogo } from '../EduMartLogo';
import { SellerViewMode, AppNotification } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface SellerHeaderProps {
  currentView: SellerViewMode;
  onNavigate: (view: SellerViewMode) => void;
  currency: 'USD' | 'INR';
  onToggleCurrency: () => void;
  notifications: AppNotification[];
  onMarkNotificationRead: (id: string) => void;
}

export const SellerHeader: React.FC<SellerHeaderProps> = ({
  currentView,
  onNavigate,
  currency,
  onToggleCurrency,
  notifications,
  onMarkNotificationRead,
}) => {
  const { user, logout } = useAuth();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = [
    { id: 'seller-dashboard' as SellerViewMode, label: 'Dashboard', icon: BarChart3 },
    { id: 'seller-products' as SellerViewMode, label: 'Listings & Stock', icon: Layers },
    { id: 'seller-orders' as SellerViewMode, label: 'Orders & Dispatch', icon: Package },
    { id: 'seller-sales' as SellerViewMode, label: 'Financials & Payouts', icon: DollarSign },
    { id: 'seller-profile' as SellerViewMode, label: 'Store & Bank Profile', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo with Publisher & Seller badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('seller-dashboard')}>
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md">
                E
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                Edu<span className="text-blue-400">Mart</span>
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950 border border-indigo-700/60 text-indigo-300 text-[11px] font-bold uppercase tracking-wider">
              <Store className="w-3 h-3 text-indigo-400" />
              Publisher & Merchant Portal
            </span>
          </div>

          {/* Navigation Links (SELLER ONLY - ZERO STUDENT SHOPPING LINKS) */}
          <nav className="hidden lg:flex items-center space-x-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`seller-nav-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'text-blue-400 font-bold border-b-2 border-blue-400 pb-1'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center space-x-3 shrink-0">
            
            {/* Quick Add Product Button */}
            <button
              id="seller-quick-add-btn"
              onClick={() => onNavigate('seller-add-product')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-sm cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add New Listing</span>
            </button>

            {/* Currency Toggle */}
            <button
              id="seller-currency-toggle-btn"
              onClick={onToggleCurrency}
              title={`Switch currency (Current: ${currency})`}
              className="px-2.5 py-1 text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md transition border border-slate-700 cursor-pointer"
            >
              {currency === 'USD' ? '$ USD' : '₹ INR'}
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                id="seller-notif-btn"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition cursor-pointer"
                aria-label="Publisher Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-slate-900 animate-in zoom-in-50">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Panel */}
              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 p-4 animate-in fade-in zoom-in-95 text-slate-100">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-blue-400" />
                      <h4 className="text-sm font-bold text-white">Merchant Alerts</h4>
                    </div>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-800 mt-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-6">No merchant alerts</p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            onMarkNotificationRead(notif.id);
                            if (notif.linkTo === 'orders') onNavigate('seller-orders');
                            else if (notif.linkTo === 'products') onNavigate('seller-products');
                            setIsNotifOpen(false);
                          }}
                          className={`py-2.5 px-2 rounded-xl transition cursor-pointer ${
                            notif.read ? 'bg-transparent hover:bg-slate-800' : 'bg-slate-800/80 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="text-xs font-bold text-white leading-snug">
                              {notif.title}
                            </h5>
                            {!notif.read && (
                              <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                            {notif.message}
                          </p>
                          <span className="text-[9px] text-slate-500 mt-1 block">
                            {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Seller Profile Menu */}
            <div className="relative">
              <button
                id="seller-user-menu-btn"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 rounded-full border border-slate-700 hover:border-blue-400 bg-slate-800 transition cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                  {user?.sellerProfile?.storeName ? user.sellerProfile.storeName.charAt(0).toUpperCase() : 'P'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 p-2 animate-in fade-in zoom-in-95 text-slate-100">
                  <div className="p-3 bg-slate-800 rounded-xl mb-2">
                    <p className="text-xs font-bold text-white truncate">
                      {user?.sellerProfile?.storeName || user?.name}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-400 font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified Publisher</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        onNavigate('seller-dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition"
                    >
                      <BarChart3 className="w-4 h-4 text-blue-400" />
                      <span>Dashboard & Overview</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('seller-products');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition"
                    >
                      <Layers className="w-4 h-4 text-slate-400" />
                      <span>Manage Products ({user?.sellerProfile?.totalSales || 0} Sold)</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('seller-profile');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Store & Payout Settings</span>
                    </button>
                  </div>

                  <div className="border-t border-slate-800 mt-2 pt-2">
                    <button
                      id="seller-logout-btn"
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-rose-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out (Publisher)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
