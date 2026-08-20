import React from 'react';
import { ShieldAlert, ArrowLeft, Store, GraduationCap, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface Forbidden403ScreenProps {
  attemptedRole: UserRole;
  currentRole: UserRole;
  onNavigateHome: () => void;
}

export const Forbidden403Screen: React.FC<Forbidden403ScreenProps> = ({
  attemptedRole,
  currentRole,
  onNavigateHome,
}) => {
  const { logout, user } = useAuth();

  const isStudentAttemptingSeller = currentRole === 'student' && attemptedRole === 'seller';
  const isSellerAttemptingStudent = currentRole === 'seller' && attemptedRole === 'student';

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-xl shadow-slate-200/50 space-y-6">
        
        {/* Warning Icon Badge */}
        <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-sm">
          <ShieldAlert className="w-8 h-8" />
        </div>

        {/* Title */}
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            HTTP 403 — Access Denied
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">
            Unauthorized Portal Access
          </h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            {isStudentAttemptingSeller && (
              <>
                You are currently logged in as a <strong>Student</strong> (<code>{user?.email}</code>). Access to the <strong>Seller & Publisher Hub</strong> is strictly restricted to verified vendor accounts.
              </>
            )}
            {isSellerAttemptingStudent && (
              <>
                You are currently logged in as a <strong>Seller / Publisher</strong> (<code>{user?.email}</code>). Access to the <strong>Student Study Bag & Purchase Portal</strong> is reserved for student accounts.
              </>
            )}
            {!isStudentAttemptingSeller && !isSellerAttemptingStudent && (
              <>
                Your active session does not have the required permissions for this restricted area.
              </>
            )}
          </p>
        </div>

        {/* Security Role Cards Comparison */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-left space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span>Your Active Role:</span>
            <span className="font-bold uppercase text-slate-900 flex items-center gap-1">
              {currentRole === 'student' ? <GraduationCap className="w-3.5 h-3.5 text-blue-600" /> : <Store className="w-3.5 h-3.5 text-indigo-900" />}
              {currentRole}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Required Role for this Area:</span>
            <span className="font-bold uppercase text-rose-700">
              {attemptedRole}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>RBAC Enforcement:</span>
            <span className="font-bold text-emerald-600">Server & Route Protected</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            id="return-to-authorized-portal-btn"
            onClick={onNavigateHome}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-600/20 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to {currentRole === 'student' ? 'Student Dashboard' : 'Seller Hub'}</span>
          </button>

          <button
            id="switch-account-logout-btn"
            onClick={logout}
            className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out to Switch Accounts</span>
          </button>
        </div>

      </div>
    </div>
  );
};
