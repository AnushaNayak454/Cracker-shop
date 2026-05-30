import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, ShieldCheck } from 'lucide-react';
import { usePlaceOrder } from '../hooks/useOrders';
import useCartStore from '../stores/cartStore';

export default function Checkout() {
  const navigate = useNavigate();
  const placeOrderMutation = usePlaceOrder();
  const { items, coupon, discount } = useCartStore();

  const [address, setAddress] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  const subtotal = items.reduce((total, item) => {
    const variant = item.product?.variants?.find((v) => v._id === item.variantId);
    return total + (variant?.price || 0) * item.quantity;
  }, 0);

  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    placeOrderMutation.mutate(
      {
        shippingAddress: address,
        couponCode: coupon || undefined,
      },
      {
        onSuccess: (data) => {
          navigate(`/order-success/${data.order._id}`);
        },
      }
    );
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold mb-8">
        <span className="gradient-text">Checkout</span>
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Shipping Address */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-5 h-5 text-fire-500" />
              <h2 className="font-display font-bold text-lg">Shipping Address</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Full Name</label>
                <input
                  type="text"
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  className="input"
                  placeholder="John Doe"
                  required
                  id="checkout-name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Phone Number</label>
                <input
                  type="tel"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="input"
                  placeholder="+91 98765 43210"
                  required
                  id="checkout-phone"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Street Address</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="input"
                  placeholder="123 Main Street, Apartment 4B"
                  required
                  id="checkout-street"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">City</label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="input"
                  placeholder="Chennai"
                  required
                  id="checkout-city"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">State</label>
                <input
                  type="text"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="input"
                  placeholder="Tamil Nadu"
                  required
                  id="checkout-state"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Pin Code</label>
                <input
                  type="text"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="input"
                  placeholder="600001"
                  required
                  id="checkout-pincode"
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="card p-6 mt-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-fire-500" />
              <h2 className="font-display font-bold text-lg">Payment</h2>
            </div>
            <div className="glass rounded-xl p-4 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm font-medium">Cash on Delivery / Demo Payment</p>
                <p className="text-xs text-dark-300">Payment will be marked as paid instantly (demo mode)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-24">
            <h2 className="font-display font-bold text-lg mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 max-h-60 overflow-auto pr-2">
              {items.map((item) => {
                const variant = item.product?.variants?.find((v) => v._id === item.variantId);
                return (
                  <div key={item._id} className="flex items-center gap-3">
                    <img
                      src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=100'}
                      alt={item.product?.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.product?.name}</p>
                      <p className="text-xs text-dark-300">{variant?.type} × {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">₹{(variant?.price || 0) * item.quantity}</span>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-dark-500 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-200">Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount ({coupon})</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-dark-200">Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-400">Free</span> : `₹${shipping}`}</span>
              </div>
              <div className="border-t border-dark-500 pt-3 flex justify-between font-display font-bold text-lg">
                <span>Total</span>
                <span className="gradient-text">₹{total}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={placeOrderMutation.isPending}
              className="btn-primary w-full !py-3 mt-4"
              id="place-order-btn"
            >
              {placeOrderMutation.isPending ? 'Placing Order...' : `Place Order — ₹${total}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
