import { useState } from 'react';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { useMyOrders } from '../hooks/useOrders';
import Loader from '../components/ui/Loader';

const statusColors = {
  pending: 'badge-pending',
  processing: 'badge-processing',
  shipped: 'badge-shipped',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
};

export default function OrderHistory() {
  const { data, isLoading } = useMyOrders();
  const [expandedOrder, setExpandedOrder] = useState(null);

  if (isLoading) return <Loader size="lg" text="Loading orders..." />;

  const orders = data?.orders || [];

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <Package className="w-20 h-20 text-dark-500 mb-6" />
        <h2 className="font-display text-2xl font-bold mb-2">No orders yet</h2>
        <p className="text-dark-200">Place your first order and it will show up here.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold mb-8">
        Order <span className="gradient-text">History</span>
      </h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="card overflow-hidden animate-fade-in">
            {/* Order Header */}
            <button
              onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
              className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-dark-700/50 transition-colors"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-10 rounded-xl fire-gradient flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-black" />
                </div>
                <div>
                  <p className="font-semibold text-sm sm:text-base">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-dark-300">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <span className="font-display font-bold text-fire-400">₹{order.total}</span>
                  <p className="text-xs text-dark-300">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                </div>
                <span className={`badge ${statusColors[order.status]}`}>
                  {order.status}
                </span>
                {expandedOrder === order._id ? (
                  <ChevronUp className="w-5 h-5 text-dark-300" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-dark-300" />
                )}
              </div>
            </button>

            {/* Expanded Details */}
            {expandedOrder === order._id && (
              <div className="border-t border-dark-600 p-4 sm:p-5 animate-fade-in">
                {/* Items */}
                <div className="space-y-3 mb-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div>
                        <span className="font-medium">{item.name}</span>
                        <span className="text-dark-300 ml-2">({item.variantType})</span>
                      </div>
                      <div className="text-right">
                        <span className="text-dark-200">₹{item.price} × {item.quantity}</span>
                        <span className="ml-3 font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="border-t border-dark-600 pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-200">Subtotal</span>
                    <span>₹{order.subtotal}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount{order.coupon?.code ? ` (${order.coupon.code})` : ''}</span>
                      <span>-₹{order.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>

                {/* Shipping & Payment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-dark-600">
                  <div>
                    <h4 className="text-xs font-medium text-dark-200 uppercase mb-1">Shipping Address</h4>
                    <p className="text-sm">
                      {order.shippingAddress?.name}<br />
                      {order.shippingAddress?.street}<br />
                      {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.pincode}<br />
                      {order.shippingAddress?.phone}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-dark-200 uppercase mb-1">Payment</h4>
                    <p className="text-sm">
                      ID: <span className="font-mono text-xs">{order.paymentId}</span><br />
                      Status: <span className="text-green-400 capitalize">{order.paymentStatus}</span>
                    </p>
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
