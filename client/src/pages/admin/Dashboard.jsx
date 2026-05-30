import { Link } from 'react-router-dom';
import { Package, ShoppingCart, DollarSign, Users, TrendingUp, ArrowRight, Clock, CheckCircle, Truck, Loader as LoaderIcon } from 'lucide-react';
import { useAllOrders } from '../../hooks/useOrders';
import { useAdminProducts } from '../../hooks/useProducts';
import Loader from '../../components/ui/Loader';

export default function Dashboard() {
  const { data: ordersData, isLoading: ordersLoading } = useAllOrders();
  const { data: productsData, isLoading: productsLoading } = useAdminProducts();

  if (ordersLoading || productsLoading) return <Loader size="lg" text="Loading dashboard..." />;

  const stats = ordersData?.stats || {};
  const orders = ordersData?.orders || [];
  const products = productsData?.products || [];

  const cards = [
    { title: 'Total Revenue', value: `₹${stats.totalRevenue?.toLocaleString() || 0}`, icon: DollarSign, color: 'text-green-400', bg: 'bg-green-400/10' },
    { title: 'Total Orders', value: stats.totalOrders || 0, icon: ShoppingCart, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Products', value: products.length, icon: Package, color: 'text-fire-400', bg: 'bg-fire-400/10' },
    { title: 'Pending', value: stats.pending || 0, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  const statusCards = [
    { label: 'Pending', value: stats.pending || 0, icon: Clock, color: 'text-amber-400' },
    { label: 'Processing', value: stats.processing || 0, icon: LoaderIcon, color: 'text-blue-400' },
    { label: 'Shipped', value: stats.shipped || 0, icon: Truck, color: 'text-purple-400' },
    { label: 'Delivered', value: stats.delivered || 0, icon: CheckCircle, color: 'text-green-400' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">
            Admin <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-dark-200 mt-1">Overview of your store performance</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card, i) => (
          <div key={i} className="card p-5 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-dark-200">{card.title}</span>
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <p className="font-display text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Order Status Distribution */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {statusCards.map((s, i) => (
          <div key={i} className="glass rounded-xl p-4 text-center">
            <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
            <p className="font-display text-xl font-bold">{s.value}</p>
            <p className="text-xs text-dark-300 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link to="/admin/products" className="card p-5 group hover:border-fire-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-fire-400" />
              <span className="font-semibold">Manage Products</span>
            </div>
            <ArrowRight className="w-4 h-4 text-dark-400 group-hover:text-fire-400 transition-colors" />
          </div>
        </Link>
        <Link to="/admin/categories" className="card p-5 group hover:border-fire-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-fire-400" />
              <span className="font-semibold">Manage Categories</span>
            </div>
            <ArrowRight className="w-4 h-4 text-dark-400 group-hover:text-fire-400 transition-colors" />
          </div>
        </Link>
        <Link to="/admin/orders" className="card p-5 group hover:border-fire-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-5 h-5 text-fire-400" />
              <span className="font-semibold">Manage Orders</span>
            </div>
            <ArrowRight className="w-4 h-4 text-dark-400 group-hover:text-fire-400 transition-colors" />
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-dark-600 flex items-center justify-between">
          <h2 className="font-display font-bold text-lg">Recent Orders</h2>
          <Link to="/admin/orders" className="text-sm text-fire-400 hover:text-fire-300 flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600">
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Order ID</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Customer</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Total</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 10).map((order) => (
                <tr key={order._id} className="border-b border-dark-700 hover:bg-dark-700/50 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="px-5 py-3 text-sm">{order.user?.name || 'N/A'}</td>
                  <td className="px-5 py-3 text-sm font-medium">₹{order.total}</td>
                  <td className="px-5 py-3">
                    <span className={`badge badge-${order.status}`}>{order.status}</span>
                  </td>
                  <td className="px-5 py-3 text-sm text-dark-300">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-dark-300">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
