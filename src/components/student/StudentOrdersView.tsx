import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  FileText, 
  MapPin, 
  CreditCard,
  ChevronRight,
  Search,
  Filter
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { api } from '../../utils/api';

interface StudentOrdersViewProps {
  currency: 'USD' | 'INR';
  onNavigateToCatalog: () => void;
}

export const StudentOrdersView: React.FC<StudentOrdersViewProps> = ({
  currency,
  onNavigateToCatalog,
}) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await api.student.getOrders();
      if (data.success) {
        setOrders(data.orders);
        if (data.orders.length > 0) {
          setSelectedOrder(data.orders[0]);
        }
      }
    } catch (e) {
      console.error('Error fetching orders:', e);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Delivered
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Truck className="w-3 h-3 animate-pulse" />
            In Transit / Shipped
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3" />
            Processing by Publisher
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = selectedStatus === 'All' || o.status === selectedStatus;
    const matchesQuery = 
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.items.some(it => it.productName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <Package className="w-7 h-7 text-blue-600" />
          <span>My Academic Orders & Invoices</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track syllabus starter kits, textbook deliveries, and download verified student purchase receipts.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Processing', 'Shipped', 'Delivered'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                selectedStatus === st
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st} {st !== 'All' ? `(${orders.filter(o => o.status === st).length})` : `(${orders.length})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order ID or book..."
            className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="py-20 text-center text-slate-400 text-sm">
          Loading your academic orders...
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredOrders.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Orders Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            You haven't placed any orders matching the current filter.
          </p>
          <button
            onClick={onNavigateToCatalog}
            className="mt-6 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition cursor-pointer"
          >
            Explore Syllabus Catalog
          </button>
        </div>
      )}

      {/* Orders Grid & Details Layout */}
      {!loading && filteredOrders.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Orders List (Left Col) */}
          <div className="lg:col-span-5 space-y-4">
            {filteredOrders.map((order) => {
              const isSelected = selectedOrder?.id === order.id;
              return (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`bg-white rounded-2xl p-5 border transition cursor-pointer shadow-xs ${
                    isSelected
                      ? 'border-blue-600 ring-2 ring-blue-600/10'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-slate-900">
                      {order.orderNumber}
                    </span>
                    {getStatusBadge(order.status)}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3 overflow-hidden">
                      {order.items.slice(0, 3).map((it, idx) => (
                        <img
                          key={idx}
                          src={it.image}
                          alt={it.productName}
                          className="w-10 h-10 rounded-lg object-cover border-2 border-white shadow-xs"
                        />
                      ))}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {order.items[0]?.productName}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''} • {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-slate-900">
                        {currency === 'USD' ? `$${order.totalUSD}` : `₹${order.totalINR}`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Order Detailed View (Right Col) */}
          {selectedOrder && (
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Order Details</span>
                      <span className="text-xs font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                        {selectedOrder.orderNumber}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Placed on {new Date(selectedOrder.date).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    {getStatusBadge(selectedOrder.status)}
                  </div>
                </div>

                {/* Tracking Timeline */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-blue-600" />
                      Delivery Status
                    </span>
                    <span className="text-slate-500 font-medium">
                      {selectedOrder.deliveryEstimate || 'Estimated in 2-3 business days'}
                    </span>
                  </div>

                  {selectedOrder.trackingNumber && (
                    <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
                      <span className="text-slate-500">Tracking AWB:</span>
                      <span className="font-mono font-bold text-blue-700">{selectedOrder.trackingNumber}</span>
                    </div>
                  )}
                </div>

                {/* Itemized list */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Items In This Package ({selectedOrder.items.length})
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-900 line-clamp-1">{item.productName}</p>
                            <p className="text-[11px] text-slate-500">
                              Qty: {item.quantity} • {item.category}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-extrabold text-slate-900">
                            {currency === 'USD' ? `$${item.priceUSD * item.quantity}` : `₹${item.priceINR * item.quantity}`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping & Payment info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span>Shipping Address</span>
                    </div>
                    <p className="text-slate-600 font-semibold">{selectedOrder.shippingAddress?.fullName}</p>
                    <p className="text-slate-500 text-[11px]">{selectedOrder.shippingAddress?.street}</p>
                    <p className="text-slate-500 text-[11px]">
                      {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.postalCode}
                    </p>
                    <p className="text-slate-500 text-[11px] mt-1">Phone: {selectedOrder.shippingAddress?.phone}</p>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-1">
                      <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                      <span>Payment Summary</span>
                    </div>
                    <div className="flex justify-between py-0.5 text-slate-600 text-[11px]">
                      <span>Method:</span>
                      <span className="font-semibold">{selectedOrder.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between py-0.5 text-slate-600 text-[11px]">
                      <span>Payment Status:</span>
                      <span className="font-bold text-emerald-600">{selectedOrder.paymentStatus}</span>
                    </div>
                    <div className="flex justify-between py-1 border-t border-slate-200 mt-1 font-bold text-slate-900 text-xs">
                      <span>Total Paid:</span>
                      <span className="text-blue-600">
                        {currency === 'USD' ? `$${selectedOrder.totalUSD}` : `₹${selectedOrder.totalINR}`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Printable Invoice Action */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Print Verified Academic Invoice Receipt</span>
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
