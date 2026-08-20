import React, { useState } from 'react';
import { 
  Store, 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Save, 
  ShieldCheck, 
  CheckCircle2, 
  FileText,
  DollarSign
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SellerProfileData } from '../../types';

export const SellerProfileView: React.FC = () => {
  const { user, updateSellerProfile } = useAuth();
  const seller = user?.sellerProfile;

  const [storeName, setStoreName] = useState(seller?.storeName || 'Scholastic Academic Publishing');
  const [businessType, setBusinessType] = useState<any>(seller?.businessType || 'Publisher');
  const [gstin, setGstin] = useState(seller?.gstinOrTaxId || '07AAACS1429B1Z8');
  const [phone, setPhone] = useState(seller?.phone || '+91 11 4987 6500');
  const [email, setEmail] = useState(seller?.email || user?.email || 'vendor@scholastic.in');
  const [address, setAddress] = useState(seller?.address || 'Plot 42, Educational Publishers Enclave');
  const [city, setCity] = useState(seller?.city || 'New Delhi');

  // Bank Info
  const [accountHolder, setAccountHolder] = useState(seller?.bankAccount?.accountHolder || 'Scholastic Distribution LLP');
  const [accountNumber, setAccountNumber] = useState(seller?.bankAccount?.accountNumber || '918020045582910');
  const [ifsc, setIfsc] = useState(seller?.bankAccount?.ifscOrRouting || 'HDFC0001042');
  const [bankName, setBankName] = useState(seller?.bankAccount?.bankName || 'HDFC Bank, Okhla Branch');

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    setSaveSuccess(false);

    const updatedSeller: Partial<SellerProfileData> = {
      storeName,
      businessType,
      gstinOrTaxId: gstin,
      phone,
      email,
      address,
      city,
      bankAccount: {
        accountHolder,
        accountNumber,
        ifscOrRouting: ifsc,
        bankName
      }
    };

    const res = await updateSellerProfile({
      sellerProfile: updatedSeller
    });

    setSaving(false);
    if (res.success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } else {
      setErrorMsg(res.error || 'Failed to update publisher profile');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Store className="w-8 h-8 text-indigo-900" />
            <span>Store Profile & Publisher Credentials</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your verified publisher credentials, tax registration (GSTIN/VAT), and automated bank settlement details.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-bold shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verified Merchant Partner</span>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Publisher profile and banking records updated successfully!</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Business Details */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Store className="w-4 h-4 text-indigo-900" />
            <span>Publisher / Business Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Store / Publishing House Name</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Archetype</label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              >
                <option value="Publisher">Academic Book Publisher</option>
                <option value="Distributor">Educational Distributor</option>
                <option value="Bookstore">Campus Bookstore / Retailer</option>
                <option value="Lab Supplier">Laboratory & Equipment Supplier</option>
                <option value="Author">Faculty / Independent Author</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">GSTIN / Tax ID Number</label>
              <input
                type="text"
                required
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Support Phone</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Official Support Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Registered Warehouse / Office Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Operating City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>
        </div>

        {/* Bank & Payout Information */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <CreditCard className="w-4 h-4 text-indigo-900" />
            <span>Bank Account Details for Direct Settlement</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Account Holder Legal Name</label>
              <input
                type="text"
                required
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bank Name & Branch</label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Account Number</label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">IFSC / Routing / Sort Code</label>
              <input
                type="text"
                required
                value={ifsc}
                onChange={(e) => setIfsc(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-900/20 focus:border-indigo-900"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3.5 bg-indigo-900 hover:bg-indigo-950 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-900/20 transition flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Publisher Profile'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
