import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-dark-600 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-fire-500" />
              <span className="font-display text-lg font-bold gradient-text">CrackerShop</span>
            </Link>
            <p className="text-dark-200 text-sm leading-relaxed">
              Premium fireworks and crackers for Diwali, weddings, and celebrations. Quality, safety, and spectacular displays since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-dark-200 hover:text-fire-400 text-sm transition-colors">All Products</Link></li>
              <li><Link to="/products?category=sparklers" className="text-dark-200 hover:text-fire-400 text-sm transition-colors">Sparklers</Link></li>
              <li><Link to="/products?category=rockets" className="text-dark-200 hover:text-fire-400 text-sm transition-colors">Rockets</Link></li>
              <li><Link to="/products?category=combo-packs" className="text-dark-200 hover:text-fire-400 text-sm transition-colors">Combo Packs</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/orders" className="text-dark-200 hover:text-fire-400 text-sm transition-colors">Track Order</Link></li>
              <li><span className="text-dark-200 text-sm">Shipping Policy</span></li>
              <li><span className="text-dark-200 text-sm">Safety Guidelines</span></li>
              <li><span className="text-dark-200 text-sm">FAQs</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-200 text-sm">
                <Mail className="w-4 h-4 text-fire-500" />
                hello@crackershop.com
              </li>
              <li className="flex items-center gap-2 text-dark-200 text-sm">
                <Phone className="w-4 h-4 text-fire-500" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-dark-200 text-sm">
                <MapPin className="w-4 h-4 text-fire-500" />
                Sivakasi, Tamil Nadu
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-600 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-dark-300 text-sm">
            © {new Date().getFullYear()} CrackerShop. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-dark-400 text-xs">Crafted with 🧨 in Sivakasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
