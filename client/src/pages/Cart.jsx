import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Minus, Plus, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { useGetCart, useUpdateCartItem, useRemoveCartItem, useClearCart } from '../hooks/useCart';
import { useValidateCoupon } from '../hooks/useCoupons';
import useCartStore from '../stores/cartStore';
import Loader from '../components/ui/Loader';

export default function Cart() {
  const { isLoading } = useGetCart();
  const items = useCartStore((s) => s.items);
  const coupon = useCartStore((s) => s.coupon);
  const discount = useCartStore((s) => s.discount);
  const setCoupon = useCartStore((s) => s.setCoupon);
  const clearCoupon = useCartStore((s) => s.clearCoupon);

  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveCartItem();
  const clearCartMutation = useClearCart();
  const validateCouponMutation = useValidateCoupon();

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  if (isLoading) return <Loader size="lg" text="Loading cart..." />;

  // Calculate subtotal
  const subtotal = items.reduce((total, item) => {
    const variant = item.product?.variants?.find((v) => v._id === item.variantId);
    return total + (variant?.price || 0) * item.quantity;
  }, 0);

  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    validateCouponMutation.mutate(
      { code: couponCode, orderAmount: subtotal },
      {
        onSuccess: (data) => {
          setCoupon(data.coupon.code, data.coupon.discount);
        },
      }
    );
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag className="w-20 h-20 text-dark-500 mb-6" />
        <h2 className="font-display text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-dark-200 mb-6">Add some fireworks to get the party started!</p>
        <Link to="/products" className="btn-primary">
          Browse Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold">
          Shopping <span className="gradient-text">Cart</span>
        </h1>
        <button
          onClick={() => clearCartMutation.mutate()}
          className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const variant = item.product?.variants?.find((v) => v._id === item.variantId);
            return (
              <div key={item._id} className="card p-4 flex gap-4 animate-fade-in">
                <Link to={`/products/${item.product?._id}`} className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=200'}
                    alt={item.product?.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.product?._id}`} className="font-semibold hover:text-fire-400 transition-colors line-clamp-1">
                    {item.product?.name}
                  </Link>
                  <p className="text-sm text-dark-300 mt-0.5">{variant?.type}</p>
                  <p className="text-fire-400 font-display font-bold mt-1">₹{variant?.price}</p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-dark-700 rounded-lg px-2 py-1">
                      <button
                        onClick={() => {
                          if (item.quantity === 1) {
                            removeItemMutation.mutate(item._id);
                          } else {
                            updateItemMutation.mutate({ itemId: item._id, quantity: item.quantity - 1 });
                          }
                        }}
                        className="w-7 h-7 flex items-center justify-center rounded hover:bg-dark-600"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateItemMutation.mutate({ itemId: item._id, quantity: item.quantity + 1 })}
                        className="w-7 h-7 flex items-center justify-center rounded hover:bg-dark-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-semibold">₹{(variant?.price || 0) * item.quantity}</span>
                      <button
                        onClick={() => removeItemMutation.mutate(item._id)}
                        className="text-dark-400 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="font-display font-bold text-lg mb-4">Order Summary</h2>

            {/* Coupon */}
            <div className="mb-4">
              {coupon ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-green-400/5 border border-green-400/20">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-green-400" />
                    <span className="text-sm font-medium text-green-400">{coupon}</span>
                  </div>
                  <button onClick={clearCoupon} className="text-xs text-dark-300 hover:text-red-400">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Coupon code"
                    className="input text-sm flex-1"
                    id="coupon-input"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={validateCouponMutation.isPending}
                    className="btn-secondary !py-2 !px-4 text-sm"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-200">Subtotal ({items.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-dark-200">Shipping</span>
                <span className={subtotal >= 999 ? 'text-green-400' : ''}>
                  {subtotal >= 999 ? 'Free' : '₹99'}
                </span>
              </div>
              <div className="border-t border-dark-500 pt-3 flex justify-between font-display font-bold text-lg">
                <span>Total</span>
                <span className="gradient-text">₹{total + (subtotal >= 999 ? 0 : 99)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full !py-3"
              id="checkout-btn"
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>

            <Link to="/products" className="block text-center text-sm text-dark-200 hover:text-fire-400 mt-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
