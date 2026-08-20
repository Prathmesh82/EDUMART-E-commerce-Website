import React, { useState } from 'react';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Bell, 
  LogOut, 
  ChevronDown, 
  GraduationCap, 
  BookOpen, 
  Package, 
  Settings,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { EduMartLogo } from '../EduMartLogo';
import { StudentViewMode, AcademicProfile, AppNotification } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface StudentHeaderProps {
  currentView: StudentViewMode;
  onNavigate: (view: StudentViewMode) => void;
  cartCount: number;
  onOpenCart: () => void;
  academicProfile: AcademicProfile;
  onOpenProfileSelector: () => void;
  currency: 'USD' | 'INR';
  onToggleCurrency: () => void;
  notifications: AppNotification[];
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
}

export const StudentHeader: React.FC<StudentHeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  academicProfile,
  onOpenProfileSelector,
  currency,
  onToggleCurrency,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}) => {
  const { user, logout } = useAuth();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = [
    { id: 'student-dashboard' as StudentViewMode, label: 'Dashboard', icon: GraduationCap },
    { id: 'student-catalog' as StudentViewMode, label: 'Syllabus Catalog', icon: BookOpen },
    { id: 'student-orders' as StudentViewMode, label: 'My Orders', icon: Package },
    { id: 'student-profile' as StudentViewMode, label: 'Academic Profile', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Student Portal Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <EduMartLogo onClick={() => onNavigate('student-dashboard')} size="md" />
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
              <GraduationCap className="w-3 h-3" />
              Student Portal
            </span>
          </div>

          {/* Active Class Pill Quick Switcher */}
          <button
            id="student-header-active-class-pill"
            onClick={onOpenProfileSelector}
            className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition max-w-xs truncate group cursor-pointer"
            title="Change active academic profile"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-400 font-normal">Level:</span>
            <span className="text-blue-900 font-bold truncate">
              {academicProfile?.courseOrClass || 'Select Level'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 ml-0.5" />
          </button>

          {/* Navigation Links (STUDENT ONLY - ZERO SELLER LINKS) */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`student-nav-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 py-1 text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? 'text-blue-600 font-bold border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Header Action Items */}
          <div className="flex items-center space-x-3 shrink-0">
            
            {/* Currency Toggle */}
            <button
              id="currency-toggle-btn"
              onClick={onToggleCurrency}
              title={`Switch currency (Current: ${currency})`}
              className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition border border-slate-200/60 cursor-pointer"
            >
              {currency === 'USD' ? '$ USD' : '₹ INR'}
            </button>

            {/* Notifications Dropdown Trigger */}
            <div className="relative">
              <button
                id="student-notif-btn"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition cursor-pointer"
                aria-label="Student Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in-50">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Panel */}
              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-4 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-blue-600" />
                      <h4 className="text-sm font-bold text-slate-900">Student Notifications</h4>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllNotificationsRead}
                        className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 mt-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-6">No new notifications</p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            onMarkNotificationRead(notif.id);
                            if (notif.linkTo === 'orders') onNavigate('student-orders');
                            else if (notif.linkTo === 'catalog') onNavigate('student-catalog');
                            setIsNotifOpen(false);
                          }}
                          className={`py-2.5 px-2 rounded-xl transition cursor-pointer ${
                            notif.read ? 'bg-white hover:bg-slate-50' : 'bg-blue-50/60 hover:bg-blue-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="text-xs font-bold text-slate-900 leading-snug">
                              {notif.title}
                            </h5>
                            {!notif.read && (
                              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                            {notif.message}
                          </p>
                          <span className="text-[9px] text-slate-400 mt-1 block">
                            {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Study Bag (Cart) Icon */}
            <button
              id="student-cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition cursor-pointer"
              aria-label="Study Bag"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 bg-blue-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in-50">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Student Account Menu */}
            <div className="relative">
              <button
                id="student-user-menu-btn"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 rounded-full border border-slate-200 hover:border-blue-400 bg-slate-50 transition cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 animate-in fade-in zoom-in-95">
                  <div className="p-3 bg-slate-50 rounded-xl mb-2">
                    <p className="text-xs font-bold text-slate-900 truncate">{user?.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-md uppercase">
                      Student Account
                    </span>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        onNavigate('student-dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition"
                    >
                      <GraduationCap className="w-4 h-4 text-blue-600" />
                      <span>Student Dashboard</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('student-profile');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition"
                    >
                      <Settings className="w-4 h-4 text-slate-500" />
                      <span>Manage Profile & Addresses</span>
                    </button>

                    <button
                      onClick={() => {
                        onNavigate('student-orders');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition"
                    >
                      <Package className="w-4 h-4 text-slate-500" />
                      <span>Order History & Invoices</span>
                    </button>
                  </div>

                  <div className="border-t border-slate-100 mt-2 pt-2">
                    <button
                      id="student-logout-btn"
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out (Student)</span>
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
