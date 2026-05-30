import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import Loader from '../components/ui/Loader';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page')) || 1;

  const { data, isLoading } = useProducts({ category, sort, page, limit: 12, search: searchParams.get('search') });
  const { data: categoriesData } = useCategories();

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key !== 'page') params.delete('page');
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParam('search', search);
  };

  const clearFilters = () => {
    setSearch('');
    setSearchParams({});
  };

  const hasFilters = category || searchParams.get('search') || sort !== 'newest';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">
          Our <span className="gradient-text">Products</span>
        </h1>
        <p className="text-dark-200">
          {data?.pagination?.total || 0} products found
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-300" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search fireworks..."
            className="input !pl-12 !pr-4"
            id="search-input"
          />
        </form>

        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="input !w-auto min-w-[160px]"
          id="sort-select"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn-secondary !py-2 !px-4 lg:hidden"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-dark-900/90 p-6 overflow-auto' : 'hidden'} lg:block lg:relative lg:w-56 lg:flex-shrink-0`}>
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="flex items-center justify-between lg:hidden">
              <h3 className="font-display font-bold text-lg">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-dark-200">Categories</h3>
              <div className="space-y-1">
                <button
                  onClick={() => updateParam('category', '')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!category ? 'bg-fire-500/10 text-fire-400 font-medium' : 'hover:bg-dark-700 text-dark-100'}`}
                >
                  All Categories
                </button>
                {categoriesData?.categories?.map((cat) => (
                  <button
                    key={cat._id}
                    onClick={() => { updateParam('category', cat._id); setShowFilters(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === cat._id ? 'bg-fire-500/10 text-fire-400 font-medium' : 'hover:bg-dark-700 text-dark-100'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {hasFilters && (
              <button onClick={clearFilters} className="text-sm text-fire-400 hover:text-fire-300 underline">
                Clear all filters
              </button>
            )}
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {isLoading ? (
            <Loader text="Loading products..." />
          ) : data?.products?.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-dark-200 text-lg mb-4">No products found</p>
              <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {data?.products?.map((product, i) => (
                  <Link
                    key={product._id}
                    to={`/products/${product._id}`}
                    className="card group animate-fade-in"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={product.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=400'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                      {product.tags?.includes('best-seller') && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-fire-500 text-black text-xs font-bold">
                          Best Seller
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className={`w-3.5 h-3.5 ${j < Math.round(product.averageRating) ? 'fill-amber-400 text-amber-400' : 'text-dark-400'}`} />
                        ))}
                        <span className="text-xs text-dark-300 ml-1">({product.numReviews})</span>
                      </div>
                      <h3 className="font-semibold mb-1 group-hover:text-fire-400 transition-colors">{product.name}</h3>
                      <p className="text-dark-300 text-sm mb-3 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-fire-400">
                          ₹{product.variants?.[0]?.price}
                          {product.variants?.length > 1 && <span className="text-xs text-dark-300 font-normal ml-1">onwards</span>}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${product.variants?.some(v => v.stock > 0) ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                          {product.variants?.some(v => v.stock > 0) ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {data?.pagination?.pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  {Array.from({ length: data.pagination.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => updateParam('page', p.toString())}
                      className={`w-10 h-10 rounded-xl font-medium text-sm transition-colors ${p === page ? 'fire-gradient text-black' : 'bg-dark-700 hover:bg-dark-600 text-dark-100'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
