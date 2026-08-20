import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Heart, 
  ShoppingCart, 
  User, 
  Package 
} from 'lucide-react';
import { StudentViewMode } from '../../types';

interface MobileBottomNavProps {
  currentView: StudentViewMode;
  onNavigate: (view: StudentViewMode) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
}) => {
  const tabs = [
    {
      id: 'student-dashboard' as StudentViewMode,
      label: 'Home',
      icon: GraduationCap,
      action: () => onNavigate('student-dashboard'),
      isActive: currentView === 'student-dashboard' || currentView === 'student-home',
    },
    {
      id: 'student-catalog' as StudentViewMode,
      label: 'Catalog',
      icon: BookOpen,
      action: () => onNavigate('student-catalog'),
      isActive: currentView === 'student-catalog',
    },
    {
      id: 'student-wishlist' as StudentViewMode,
      label: 'Saved',
      icon: Heart,
      badge: wishlistCount,
      action: () => onNavigate('student-wishlist'),
      isActive: currentView === 'student-wishlist',
    },
    {
      id: 'cart',
      label: 'Study Bag',
      icon: ShoppingCart,
      badge: cartCount,
      action: onOpenCart,
      isActive: false,
    },
    {
      id: 'student-profile' as StudentViewMode,
      label: 'Profile',
      icon: User,
      action: () => onNavigate('student-profile'),
      isActive: currentView === 'student-profile' || currentView === 'student-orders',
    },
  ];

  return (
    <nav 
      id="student-mobile-bottom-nav" 
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 py-1.5 safe-area-pb"
      aria-label="Mobile Navigation"
    >
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              id={`mobile-tab-${tab.id}`}
              onClick={tab.action}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition min-w-[56px] min-h-[48px] cursor-pointer ${
                tab.isActive
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              aria-label={tab.label}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${tab.isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 bg-rose-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border border-white animate-in zoom-in-50">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-1 transition tracking-tight ${tab.isActive ? 'font-bold text-blue-600' : 'font-medium text-slate-500'}`}>
                {tab.label}
              </span>
              {tab.isActive && (
                <span className="absolute bottom-0 w-6 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
