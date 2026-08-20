import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  User, 
  Search, 
  Filter, 
  Edit3,
  ExternalLink,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { api } from '../../utils/api';

interface SellerOrdersManagementViewProps {
  currency: 'USD' | 'INR';
}

export const SellerOrdersManagementView: React.FC<SellerOrdersManagementViewProps> = ({ currency }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  
  // Status update modal
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus>('Processing');
  const [trackingNumber, setTrackingNumber] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchSellerOrders();
  }, []);

  const fetchSellerOrders = async () => {
    setLoading(true);
    try {
      const data = await api.seller.getOrders();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (e) {
      console.error('Error fetching seller orders:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenStatusModal = (order: Order) => {
    setEditingOrder(order);
    setNewStatus(order.status);
    setTrackingNumber(order.trackingNumber || '');
    setUpdateMsg(null);
  };

  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    setIsUpdating(true);
    setUpdateMsg(null);

    try {
      const res = await api.seller.updateOrderStatus(
        editingOrder.id,
        newStatus,
        newStatus === 'Shipped' || trackingNumber ? trackingNumber : undefined
      );

      if (res.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === editingOrder.id ? { ...o, status: newStatus, trackingNumber } : o))
        );
        setUpdateMsg(`Order updated to ${newStatus}`);
        setTimeout(() => {
          setEditingOrder(null);
        }, 1200);
      }
    } catch (e: any) {
      setUpdateMsg(e.message || 'Failed to update order');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = filterStatus === 'All' || o.status === filterStatus;
    const matchesSearch = 
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.studentName.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some(it => it.productName.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <Package className="w-7 h-7 text-indigo-900" />
          <span>Publisher Orders & Fulfillment</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage incoming student purchases, process packages, and upload courier tracking identifiers (AWB).
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                filterStatus === st
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st} {st !== 'All' ? `(${orders.filter(o => o.status === st).length})` : `(${orders.length})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order #, student name, book..."
            className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900"
          />
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="py-20 text-center text-slate-400 text-sm">
          Loading merchant order backlog...
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredOrders.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">No Orders in this Status</h3>
          <p className="text-xs text-slate-500 mt-1">
            New orders from students will appear here in real-time.
          </p>
        </div>
      )}

      {/* Orders Table */}
      {!loading && filteredOrders.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Order ID & Date</th>
                  <th className="px-6 py-4">Student & Address</th>
                  <th className="px-6 py-4">Items Ordered</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Status & Courier</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80 transition">
                    
                    {/* Order ID */}
                    <td className="px-6 py-4 align-top">
                      <span className="font-extrabold text-slate-900 block">{order.orderNumber}</span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(order.date).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Student Info */}
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-start gap-2">
                        <User className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-900">{order.studentName}</p>
                          <p className="text-[11px] text-slate-500 max-w-xs line-clamp-2">
                            {order.shippingAddress?.street}, {order.shippingAddress?.city}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Phone: {order.shippingAddress?.phone}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Items */}
                    <td className="px-6 py-4 align-top">
                      <div className="space-y-1 max-w-sm">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                              {it.quantity}x
                            </span>
                            <span className="text-xs text-slate-800 truncate">{it.productName}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 align-top">
                      <span className="text-sm font-extrabold text-slate-900 block">
                        {currency === 'USD' ? `$${order.totalUSD}` : `₹${order.totalINR}`}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-semibold uppercase">
                        {order.paymentMethod} • {order.paymentStatus}
                      </span>
                    </td>

                    {/* Status & Courier */}
                    <td className="px-6 py-4 align-top">
                      <div className="space-y-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : order.status === 'Shipped'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {order.status}
                        </span>

                        {order.trackingNumber && (
                          <p className="text-[10px] font-mono text-slate-500">
                            AWB: {order.trackingNumber}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 align-top text-right">
                      <button
                        onClick={() => handleOpenStatusModal(order)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Update Status</span>
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Update Order Status: {editingOrder.orderNumber}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Student: {editingOrder.studentName} ({editingOrder.items.length} items)
            </p>

            {updateMsg && (
              <div className="mb-4 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
                {updateMsg}
              </div>
            )}

            <form onSubmit={handleSaveStatus} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Fulfillment Stage</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-900"
                >
                  <option value="Pending">Pending (Awaiting Packing)</option>
                  <option value="Processing">Processing / Assembling Bundle</option>
                  <option value="Shipped">Shipped / Dispatched via Courier</option>
                  <option value="Delivered">Delivered to Campus</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Courier Name & Tracking AWB Number
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="e.g. DTDC-IND-8829104 or BLUEDART-772910"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-900 font-mono"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  The student will receive an instant notification with this tracking ID.
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-5 py-2 bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-bold rounded-xl shadow-md transition cursor-pointer"
                >
                  {isUpdating ? 'Updating...' : 'Save & Notify Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
