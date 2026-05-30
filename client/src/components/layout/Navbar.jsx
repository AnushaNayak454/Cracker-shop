import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Sparkles, LayoutDashboard, LogOut, Package, ChevronDown } from 'lucide-react';
import useAuthStore from '../../stores/authStore';
import useCartStore from '../../stores/cartStore';
import { useLogout } from '../../hooks/useAuth';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, isAdmin, user } = useAuthStore();
  const items = useCartStore((s) => s.items);
  const cartCount = items.reduce((t, i) => t + i.quantity, 0);
  const logoutMutation = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutMutation.mutate();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Sparkles className="w-7 h-7 text-fire-500 group-hover:animate-pulse-glow transition-all" />
            <span className="font-display text-xl font-bold gradient-text">CrackerShop</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-dark-100 hover:text-fire-400 transition-colors font-medium">
              Home
            </Link>
            <Link to="/products" className="text-dark-100 hover:text-fire-400 transition-colors font-medium">
              Shop
            </Link>
            {isAuthenticated && (
              <Link to="/orders" className="text-dark-100 hover:text-fire-400 transition-colors font-medium">
                My Orders
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="text-fire-400 hover:text-fire-300 transition-colors font-medium flex items-center gap-1">
                <LayoutDashboard className="w-4 h-4" />
                Admin
              </Link>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-xl hover:bg-dark-700 transition-colors"
              id="cart-icon"
            >
              <ShoppingCart className="w-5 h-5 text-dark-100" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-fire-500 text-xs font-bold text-black rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-2 rounded-xl hover:bg-dark-700 transition-colors"
                  id="user-menu-btn"
                >
                  <div className="w-8 h-8 rounded-full fire-gradient flex items-center justify-center">
                    <span className="text-sm font-bold text-black">{user?.name?.charAt(0)}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-dark-200 hidden sm:block" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-dark-700 border border-dark-500 shadow-2xl py-2 animate-fade-in">
                    <div className="px-4 py-2 border-b border-dark-500">
                      <p className="text-sm font-semibold">{user?.name}</p>
                      <p className="text-xs text-dark-200">{user?.email}</p>
                    </div>
                    <Link
                      to="/orders"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-dark-600 transition-colors"
                    >
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-dark-600 transition-colors text-fire-400"
                      >
                        <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-dark-600 transition-colors text-red-400 w-full"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm !py-2 !px-4">
                Login
              </Link>
            )}

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-xl hover:bg-dark-700 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              id="mobile-menu-btn"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-dark-600 animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link to="/" onClick={() => setMobileOpen(false)} className="px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Home</Link>
              <Link to="/products" onClick={() => setMobileOpen(false)} className="px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Shop</Link>
              {isAuthenticated && (
                <Link to="/orders" onClick={() => setMobileOpen(false)} className="px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">My Orders</Link>
              )}
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)} className="px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors text-fire-400">Admin Dashboard</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
