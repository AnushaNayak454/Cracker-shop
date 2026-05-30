import { useState } from 'react';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { useAllOrders, useUpdateOrderStatus } from '../../hooks/useOrders';
import Loader from '../../components/ui/Loader';

const statusColors = {
  pending: 'badge-pending',
  processing: 'badge-processing',
  shipped: 'badge-shipped',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
};

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function ManageOrders() {
  const { data, isLoading } = useAllOrders();
  const updateStatusMutation = useUpdateOrderStatus();
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

  if (isLoading) return <Loader size="lg" text="Loading orders..." />;

  const orders = data?.orders || [];
  const stats = data?.stats || {};
  const filteredOrders = filterStatus ? orders.filter((o) => o.status === filterStatus) : orders;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">
            Manage <span className="gradient-text">Orders</span>
          </h1>
          <p className="text-dark-200 mt-1">{orders.length} orders total · ₹{stats.totalRevenue?.toLocaleString()} revenue</p>
        </div>

        {/* Status Filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input !w-auto min-w-[160px]"
          id="order-status-filter"
        >
          <option value="">All Statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Orders */}
      <div className="space-y-3">
        {filteredOrders.length === 0 && (
          <div className="text-center py-16">
            <Package className="w-16 h-16 mx-auto text-dark-500 mb-4" />
            <p className="text-dark-300">No orders found</p>
          </div>
        )}
        {filteredOrders.map((order) => (
          <div key={order._id} className="card overflow-hidden animate-fade-in">
            <div
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-dark-700/50 transition-colors"
              onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl fire-gradient flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-black" />
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    #{order._id.slice(-8).toUpperCase()}
                    <span className="text-dark-300 font-normal ml-3">{order.user?.name}</span>
                  </p>
                  <p className="text-xs text-dark-300">{order.user?.email} · {new Date(order.createdAt).toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-fire-400 hidden sm:block">₹{order.total}</span>

                {/* Status dropdown */}
                <select
                  value={order.status}
                  onChange={(e) => {
                    e.stopPropagation();
                    updateStatusMutation.mutate({ id: order._id, status: e.target.value });
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className={`badge ${statusColors[order.status]} cursor-pointer border-0 outline-none bg-transparent pr-6 appearance-none text-xs font-bold uppercase`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23888' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 4px center',
                  }}
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s} className="bg-dark-700 text-white">{s}</option>
                  ))}
                </select>

                {expandedOrder === order._id ? (
                  <ChevronUp className="w-5 h-5 text-dark-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-dark-400" />
                )}
              </div>
            </div>

            {expandedOrder === order._id && (
              <div className="border-t border-dark-600 p-4 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Items */}
                  <div>
                    <h4 className="text-xs font-medium text-dark-200 uppercase mb-3">Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span>
                            {item.name} <span className="text-dark-400">({item.variantType})</span> × {item.quantity}
                          </span>
                          <span className="font-medium">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-dark-600 mt-3 pt-3 space-y-1 text-sm">
                      <div className="flex justify-between"><span className="text-dark-200">Subtotal</span><span>₹{order.subtotal}</span></div>
                      {order.discount > 0 && (
                        <div className="flex justify-between text-green-400">
                          <span>Discount{order.coupon?.code ? ` (${order.coupon.code})` : ''}</span>
                          <span>-₹{order.discount}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold"><span>Total</span><span>₹{order.total}</span></div>
                    </div>
                  </div>

                  {/* Address & Payment */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-medium text-dark-200 uppercase mb-2">Shipping</h4>
                      <p className="text-sm">
                        {order.shippingAddress?.name}<br />
                        {order.shippingAddress?.street}<br />
                        {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.pincode}<br />
                        📞 {order.shippingAddress?.phone}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-dark-200 uppercase mb-2">Payment</h4>
                      <p className="text-sm">
                        ID: <span className="font-mono text-xs text-fire-400">{order.paymentId}</span><br />
                        Status: <span className="text-green-400 capitalize">{order.paymentStatus}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
