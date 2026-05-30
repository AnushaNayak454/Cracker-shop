import { Link } from 'react-router-dom';
import { Sparkles, Rocket, Flame, Star, ArrowRight, ShieldCheck, Truck, Gift } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import Loader from '../components/ui/Loader';

export default function Home() {
  const { data: productsData, isLoading } = useProducts({ limit: 6, sort: 'rating' });
  const { data: categoriesData } = useCategories();

  return (
    <div>
      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(249,115,22,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(245,158,11,0.2) 0%, transparent 50%), radial-gradient(circle at 50% 80%, rgba(249,115,22,0.15) 0%, transparent 50%)'
        }} />

        {/* Floating sparkles */}
        <div className="absolute top-20 left-20 animate-float opacity-30">
          <Sparkles className="w-8 h-8 text-fire-400" />
        </div>
        <div className="absolute top-40 right-32 animate-float opacity-20" style={{ animationDelay: '1s' }}>
          <Star className="w-6 h-6 text-amber-400" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float opacity-25" style={{ animationDelay: '2s' }}>
          <Flame className="w-10 h-10 text-fire-500" />
        </div>
        <div className="absolute top-1/3 right-20 animate-float opacity-20" style={{ animationDelay: '0.5s' }}>
          <Rocket className="w-7 h-7 text-amber-400" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-fade-in-up">
            <Flame className="w-4 h-4 text-fire-500" />
            <span className="text-sm font-medium text-fire-300">Diwali Season — Up to 40% Off</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="text-white">Light Up Your</span>
            <br />
            <span className="gradient-text">Celebrations</span>
          </h1>

          <p className="text-lg sm:text-xl text-dark-100 max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Premium fireworks and crackers for unforgettable moments.
            Trusted quality, stunning visuals, and safe celebrations for every occasion.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/products" className="btn-primary text-base !px-8 !py-3.5">
              Shop Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/products?category=combo-packs" className="btn-secondary text-base !px-8 !py-3.5">
              View Combo Packs
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 text-dark-200">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              <span className="text-sm">Safety Certified</span>
            </div>
            <div className="flex items-center gap-2 text-dark-200">
              <Truck className="w-5 h-5 text-blue-400" />
              <span className="text-sm">Free Delivery ₹999+</span>
            </div>
            <div className="flex items-center gap-2 text-dark-200">
              <Gift className="w-5 h-5 text-fire-400" />
              <span className="text-sm">Exclusive Combos</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CATEGORIES ═══ */}
      {categoriesData?.categories && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">
              Shop by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-dark-200">Find the perfect fireworks for your celebration</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categoriesData.categories.map((cat, i) => (
              <Link
                key={cat._id}
                to={`/products?category=${cat._id}`}
                className="card group p-4 text-center hover:border-fire-500/30"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-3 rounded-2xl fire-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7 text-black" />
                </div>
                <h3 className="font-medium text-sm">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ═══ FEATURED PRODUCTS ═══ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Featured <span className="gradient-text">Fireworks</span>
            </h2>
            <p className="text-dark-200">Handpicked selections for your brightest moments</p>
          </div>
          <Link to="/products" className="btn-secondary !py-2 !px-4 text-sm hidden sm:flex">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <Loader text="Loading products..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsData?.products?.map((product, i) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="card group animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={product.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                  {product.tags?.includes('best-seller') && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-fire-500 text-black text-xs font-bold">
                      Best Seller
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className={`w-3.5 h-3.5 ${j < Math.round(product.averageRating) ? 'fill-amber-400 text-amber-400' : 'text-dark-400'}`}
                        />
                      ))}
                      <span className="text-xs text-dark-200 ml-1">({product.numReviews})</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-fire-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-dark-200 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-fire-400 text-lg">
                      ₹{product.variants?.[0]?.price}
                    </span>
                    <span className="text-xs text-dark-300">
                      {product.variants?.length} variant{product.variants?.length > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-8 sm:hidden">
          <Link to="/products" className="btn-primary">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ═══ PROMO BANNER ═══ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative" style={{
          background: 'linear-gradient(135deg, #1a0a00 0%, #2d1200 50%, #1a0a00 100%)'
        }}>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(249,115,22,0.4) 0%, transparent 60%)'
          }} />
          <div className="relative z-10 p-8 sm:p-12 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-fire-500/30 mb-6">
              <Flame className="w-4 h-4 text-fire-400" />
              <span className="text-sm text-fire-300 font-medium">Limited Time Offer</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white">
              Diwali Mega Sale is <span className="gradient-text">LIVE!</span>
            </h2>
            <p className="text-dark-100 text-lg mb-8 max-w-xl mx-auto">
              Use code <span className="font-mono font-bold text-fire-400 px-2 py-1 rounded-lg bg-fire-500/10">DIWALI20</span> to get 20% off on all orders above ₹500.
            </p>
            <Link to="/products" className="btn-primary text-base !px-8 !py-3.5">
              Shop the Sale <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, color: 'text-green-400', bg: 'bg-green-400/10', title: 'Safety Certified', desc: 'All products meet safety standards' },
            { icon: Truck, color: 'text-blue-400', bg: 'bg-blue-400/10', title: 'Fast Delivery', desc: 'Free shipping on orders ₹999+' },
            { icon: Gift, color: 'text-fire-400', bg: 'bg-fire-400/10', title: 'Gift Packs', desc: 'Ready-made celebration combos' },
            { icon: Star, color: 'text-amber-400', bg: 'bg-amber-400/10', title: 'Top Rated', desc: '4.7★ average customer rating' },
          ].map((feat, i) => (
            <div key={i} className="card p-6 text-center hover:border-dark-400">
              <div className={`w-12 h-12 mx-auto mb-4 rounded-xl ${feat.bg} flex items-center justify-center`}>
                <feat.icon className={`w-6 h-6 ${feat.color}`} />
              </div>
              <h3 className="font-semibold mb-1">{feat.title}</h3>
              <p className="text-dark-200 text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
