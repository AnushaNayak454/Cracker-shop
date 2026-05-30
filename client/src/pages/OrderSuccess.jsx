import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Copy } from 'lucide-react';
import { useOrder } from '../hooks/useOrders';
import Loader from '../components/ui/Loader';
import toast from 'react-hot-toast';

export default function OrderSuccess() {
  const { id } = useParams();
  const { data, isLoading } = useOrder(id);

  if (isLoading) return <Loader size="lg" text="Loading order..." />;

  const order = data?.order;

  const copyPaymentId = () => {
    navigator.clipboard.writeText(order?.paymentId);
    toast.success('Payment ID copied!');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full text-center animate-fade-in-up">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-400/10 flex items-center justify-center animate-pulse-glow" style={{ '--tw-shadow-color': 'rgba(74,222,128,0.3)' }}>
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">Order Placed!</h1>
        <p className="text-dark-200 text-lg mb-8">
          Thank you for your purchase. Your order has been confirmed.
        </p>

        {order && (
          <div className="card p-6 text-left mb-8">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-200">Order ID</span>
                <span className="font-mono text-xs">{order._id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-200">Payment ID</span>
                <button onClick={copyPaymentId} className="flex items-center gap-1 font-mono text-xs text-fire-400 hover:text-fire-300">
                  {order.paymentId} <Copy className="w-3 h-3" />
                </button>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-200">Status</span>
                <span className="badge badge-pending">{order.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-200">Items</span>
                <span>{order.items?.length} item{order.items?.length > 1 ? 's' : ''}</span>
              </div>
              <div className="border-t border-dark-500 pt-3 flex justify-between font-display font-bold text-lg">
                <span>Total Paid</span>
                <span className="gradient-text">₹{order.total}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/orders" className="btn-primary">
            <Package className="w-5 h-5" /> View My Orders
          </Link>
          <Link to="/products" className="btn-secondary">
            Continue Shopping <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
