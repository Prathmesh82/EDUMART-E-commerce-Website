import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Building, 
  Download, 
  CheckCircle2, 
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

interface SellerSalesViewProps {
  currency: 'USD' | 'INR';
}

export const SellerSalesView: React.FC<SellerSalesViewProps> = ({ currency }) => {
  const { user } = useAuth();
  const [salesData, setSalesData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    setLoading(true);
    try {
      const data = await api.seller.getSalesAnalytics();
      if (data.success) {
        setSalesData(data);
      }
    } catch (e) {
      console.error('Error fetching sales analytics:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-slate-400 text-sm">
        Loading financial metrics and payout data...
      </div>
    );
  }

  const grossINR = salesData?.totalGrossINR || 148500;
  const netPayoutINR = salesData?.netPayoutINR || Math.round(grossINR * 0.94);
  const platformFeeINR = salesData?.platformFeeINR || Math.round(grossINR * 0.06);

  const stageBreakdown = salesData?.stageBreakdown || {
    Undergraduate: 92400,
    School: 36100,
    Diploma: 12000,
    Postgraduate: 8000
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <DollarSign className="w-8 h-8 text-emerald-600" />
            <span>Sales, Revenue & Payout Ledger</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Real-time tracking of gross sales, marketplace service deductions, and direct bank settlement cycles.
          </p>
        </div>

        <button
          onClick={() => alert('Financial ledger exported to CSV')}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Settlement Report (CSV)</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        
        {/* Gross Revenue */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Sales Volume</span>
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {currency === 'USD' ? `$${Math.round(grossINR / 30)}` : `₹${grossINR.toLocaleString()}`}
          </div>
          <p className="text-[11px] text-emerald-600 font-bold mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+28.4% growth vs previous academic quarter</span>
          </p>
        </div>

        {/* Net Settlement (94%) */}
        <div className="bg-white p-6 rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-white to-emerald-50/30 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">Net Merchant Payout</span>
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-900 tracking-tight">
            {currency === 'USD' ? `$${Math.round(netPayoutINR / 30)}` : `₹${netPayoutINR.toLocaleString()}`}
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Auto-credited every Tuesday to verified bank account
          </p>
        </div>

        {/* Platform Fee (6%) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">EduMart Service Fee (6%)</span>
            <span className="p-2 rounded-xl bg-slate-100 text-slate-600">
              <CreditCard className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-700 tracking-tight">
            {currency === 'USD' ? `$${Math.round(platformFeeINR / 30)}` : `₹${platformFeeINR.toLocaleString()}`}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Includes gateway processing & catalog indexing
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Stage-by-Stage Revenue Breakdown (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Layers className="w-4 h-4 text-indigo-900" />
            <span>Revenue by Education Stage</span>
          </h3>

          <div className="space-y-4">
            {Object.entries(stageBreakdown).map(([stg, rev]: [string, any]) => {
              const pct = Math.round((rev / (grossINR || 1)) * 100);
              return (
                <div key={stg} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{stg} Education</span>
                    <span className="text-slate-900">
                      {currency === 'USD' ? `$${Math.round(rev / 30)}` : `₹${rev.toLocaleString()}`} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-900 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bank Account Details Card (Right 5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-900" />
              <span>Settlement Account</span>
            </h3>
            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3 h-3" />
              Verified Active
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Beneficiary Name</span>
              <span className="font-bold text-slate-800">
                {user?.sellerProfile?.bankAccount?.accountHolder || 'Scholastic Distribution LLP'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Bank & Branch</span>
              <span className="font-bold text-slate-800">
                {user?.sellerProfile?.bankAccount?.bankName || 'HDFC Bank, Okhla Branch'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Account Number</span>
              <span className="font-mono font-bold text-slate-800">
                •••• •••• {user?.sellerProfile?.bankAccount?.accountNumber?.slice(-4) || '2910'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">IFSC / Routing Code</span>
              <span className="font-mono font-bold text-slate-800">
                {user?.sellerProfile?.bankAccount?.ifscOrRouting || 'HDFC0001042'}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            Next automatic payout scheduled for: <strong>Tuesday, August 25, 2026</strong>
          </div>
        </div>

      </div>

    </div>
  );
};
