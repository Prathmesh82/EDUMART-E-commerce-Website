import React, { useState } from 'react';
import { 
  GraduationCap, 
  Store, 
  Lock, 
  Mail, 
  ArrowRight, 
  User as UserIcon, 
  ShieldCheck, 
  Sparkles, 
  Building, 
  AlertCircle,
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { EduMartLogo } from '../EduMartLogo';
import { UserRole, EducationStage } from '../../types';
import { EDUCATION_STAGES } from '../../data/educationHierarchy';

interface AuthScreenProps {
  initialRole?: UserRole;
  onSuccess: (role: UserRole) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ initialRole = 'student', onSuccess }) => {
  const { login, register, demoLogin, error, clearError, isLoading } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regInstitution, setRegInstitution] = useState('');
  const [regStage, setRegStage] = useState<EducationStage>('Undergraduate');
  const [regCourse, setRegCourse] = useState('B.Tech / B.E.');
  
  // Seller Register State
  const [storeName, setStoreName] = useState('');
  const [businessType, setBusinessType] = useState<'Publisher' | 'Distributor' | 'Author' | 'Bookstore' | 'Lab Supplier'>('Publisher');
  const [gstin, setGstin] = useState('');
  const [phone, setPhone] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (!email || !password) return;

    const res = await login(email, password);
    if (res.success && res.role) {
      onSuccess(res.role);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (!regName || !regEmail || !regPassword) return;

    const res = await register({
      name: regName,
      email: regEmail,
      password: regPassword,
      role: selectedRole,
      institution: regInstitution || (selectedRole === 'student' ? 'Delhi University' : undefined),
      academicProfile: selectedRole === 'student' ? {
        stage: regStage,
        courseOrClass: regCourse,
        label: `${regCourse} (${regStage})`
      } : undefined,
      sellerDetails: selectedRole === 'seller' ? {
        storeName: storeName || `${regName}'s Academic Depot`,
        businessType,
        gstin: gstin || '07AAAAA0000A1Z5',
        phone: phone || '+91 98765 43210',
        address: 'Educational Trade Enclave'
      } : undefined
    });

    if (res.success && res.role) {
      onSuccess(res.role);
    }
  };

  const handleQuickDemo = async (role: UserRole) => {
    clearError();
    const res = await demoLogin(role);
    if (res.success && res.role) {
      onSuccess(res.role);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Background Graphic Accents */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="flex justify-center mb-4">
          <EduMartLogo size="lg" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Role-Based Academic Access
        </h2>
        <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto">
          Dedicated portals for Students and Verified Academic Publishers & Vendors.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl shadow-slate-200/60 sm:rounded-3xl border border-slate-200">
          
          {/* Role Segmented Selector */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 text-center">
              Select Your Portal Role
            </label>
            <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl">
              <button
                type="button"
                id="select-role-student-btn"
                onClick={() => setSelectedRole('student')}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition ${
                  selectedRole === 'student'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student Portal</span>
              </button>

              <button
                type="button"
                id="select-role-seller-btn"
                onClick={() => setSelectedRole('seller')}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition ${
                  selectedRole === 'seller'
                    ? 'bg-indigo-900 text-white shadow-md shadow-indigo-900/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Seller & Publisher Hub</span>
              </button>
            </div>
          </div>

          {/* Quick Demo Access Bar */}
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-slate-800">Quick Demo Access (One-Click)</p>
                <p className="text-slate-500 text-[11px]">Instant login with preloaded data</p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                id="demo-student-login-btn"
                onClick={() => handleQuickDemo('student')}
                disabled={isLoading}
                className="flex-1 sm:flex-none px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition shadow-xs cursor-pointer"
              >
                Demo Student
              </button>
              <button
                type="button"
                id="demo-seller-login-btn"
                onClick={() => handleQuickDemo('seller')}
                disabled={isLoading}
                className="flex-1 sm:flex-none px-3 py-1.5 bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-bold rounded-lg transition shadow-xs cursor-pointer"
              >
                Demo Seller
              </button>
            </div>
          </div>

          {/* Tab Switcher (Login vs Register) */}
          <div className="flex border-b border-slate-200 mb-6">
            <button
              id="auth-tab-login"
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition ${
                activeTab === 'login'
                  ? selectedRole === 'student' ? 'border-blue-600 text-blue-600' : 'border-indigo-900 text-indigo-900'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              Sign In to {selectedRole === 'student' ? 'Student Dashboard' : 'Seller Hub'}
            </button>
            <button
              id="auth-tab-register"
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition ${
                activeTab === 'register'
                  ? selectedRole === 'student' ? 'border-blue-600 text-blue-600' : 'border-indigo-900 text-indigo-900'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              Register as New {selectedRole === 'student' ? 'Student' : 'Publisher'}
            </button>
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* ================================================================ */}
          {/* LOGIN FORM */}
          {/* ================================================================ */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="login-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={selectedRole === 'student' ? 'student@edumart.com' : 'seller@edumart.com'}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="login-password-input"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (e.g. student123 / seller123)"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                  />
                </div>
              </div>

              {/* Account Role Notice */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  Logging into the <strong>{selectedRole === 'student' ? 'Student Portal' : 'Seller Hub'}</strong>. Role authorization will be validated server-side.
                </span>
              </div>

              <button
                type="submit"
                id="login-submit-btn"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-xl text-white text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  selectedRole === 'student'
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                    : 'bg-indigo-900 hover:bg-indigo-950 shadow-indigo-900/20'
                }`}
              >
                {isLoading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Enter {selectedRole === 'student' ? 'Student Dashboard' : 'Seller Hub'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ================================================================ */}
          {/* REGISTER FORM */}
          {/* ================================================================ */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {selectedRole === 'student' ? 'Full Name' : 'Publisher / Representative Name'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <input
                    id="register-name-input"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder={selectedRole === 'student' ? 'e.g. Aarav Sharma' : 'e.g. Rajesh Khurana (Scholastic)'}
                    className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="register-email-input"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="name@institution.edu"
                    className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="register-password-input"
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                  />
                </div>
              </div>

              {/* Student-Specific Registration Fields */}
              {selectedRole === 'student' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Education Stage
                      </label>
                      <select
                        id="register-student-stage"
                        value={regStage}
                        onChange={(e) => setRegStage(e.target.value as EducationStage)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      >
                        {EDUCATION_STAGES.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Course / Class
                      </label>
                      <input
                        id="register-student-course"
                        type="text"
                        value={regCourse}
                        onChange={(e) => setRegCourse(e.target.value)}
                        placeholder="e.g. 10th CBSE or B.Tech CSE"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      School / College / University Name
                    </label>
                    <input
                      id="register-student-institution"
                      type="text"
                      value={regInstitution}
                      onChange={(e) => setRegInstitution(e.target.value)}
                      placeholder="e.g. IIT Delhi, Delhi Public School"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </>
              )}

              {/* Seller-Specific Registration Fields */}
              {selectedRole === 'seller' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Publisher / Store Name
                      </label>
                      <input
                        id="register-seller-store-name"
                        type="text"
                        required
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder="e.g. Oxford Academic Books"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Business Type
                      </label>
                      <select
                        id="register-seller-business-type"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                      >
                        <option value="Publisher">Academic Publisher</option>
                        <option value="Distributor">Educational Distributor</option>
                        <option value="Bookstore">Campus Bookstore</option>
                        <option value="Lab Supplier">Lab & Equipment Supplier</option>
                        <option value="Author">Faculty / Author</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        GSTIN / Tax ID
                      </label>
                      <input
                        id="register-seller-gstin"
                        type="text"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                        placeholder="07AAAAA0000A1Z5"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Vendor Support Phone
                      </label>
                      <input
                        id="register-seller-phone"
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 11 4987 6500"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                id="register-submit-btn"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-xl text-white text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  selectedRole === 'student'
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                    : 'bg-indigo-900 hover:bg-indigo-950 shadow-indigo-900/20'
                }`}
              >
                {isLoading ? (
                  <span>Creating Account...</span>
                ) : (
                  <>
                    <span>Create {selectedRole === 'student' ? 'Student' : 'Publisher'} Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
