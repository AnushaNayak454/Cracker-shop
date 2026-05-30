import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Minus, Plus, ChevronLeft, Package, AlertTriangle } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { useProductReviews, useAddReview } from '../hooks/useReviews';
import { useAddToCart } from '../hooks/useCart';
import useAuthStore from '../stores/authStore';
import StarRating from '../components/ui/StarRating';
import Loader from '../components/ui/Loader';

export default function ProductDetail() {
  const { id } = useParams();
  const { data, isLoading } = useProduct(id);
  const { data: reviewsData } = useProductReviews(id);
  const addToCartMutation = useAddToCart();
  const addReviewMutation = useAddReview();
  const { isAuthenticated } = useAuthStore();

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  if (isLoading) return <Loader size="lg" text="Loading product..." />;

  const product = data?.product;
  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-semibold mb-4">Product not found</h2>
      <Link to="/products" className="btn-primary">Back to Products</Link>
    </div>
  );

  const variant = product.variants[selectedVariant];
  const inStock = variant?.stock > 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    addToCartMutation.mutate({
      productId: product._id,
      variantId: variant._id,
      quantity,
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    addReviewMutation.mutate(
      { productId: id, data: reviewForm },
      { onSuccess: () => setReviewForm({ rating: 5, comment: '' }) }
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Link to="/products" className="inline-flex items-center gap-1 text-dark-200 hover:text-fire-400 text-sm mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Products
      </Link>

      {/* Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden border border-dark-600 aspect-square">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=800'}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-2">
            <span className="text-sm text-fire-400 font-medium">{product.category?.name}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.round(product.averageRating) ? 'fill-amber-400 text-amber-400' : 'text-dark-400'}`} />
              ))}
            </div>
            <span className="text-sm text-dark-200">
              {product.averageRating} ({product.numReviews} reviews)
            </span>
          </div>

          <p className="text-dark-200 leading-relaxed mb-6">{product.description}</p>

          {/* Variants */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-dark-200">Select Pack</h3>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v, i) => (
                <button
                  key={v._id}
                  onClick={() => { setSelectedVariant(i); setQuantity(1); }}
                  className={`px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                    selectedVariant === i
                      ? 'border-fire-500 bg-fire-500/10 text-fire-400'
                      : 'border-dark-500 hover:border-dark-400 text-dark-100'
                  } ${v.stock === 0 ? 'opacity-50 line-through' : ''}`}
                >
                  <div>{v.type}</div>
                  <div className="font-display font-bold text-lg mt-1">₹{v.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Stock Info */}
          <div className="flex items-center gap-2 mb-6">
            <Package className={`w-4 h-4 ${inStock ? 'text-green-400' : 'text-red-400'}`} />
            <span className={`text-sm font-medium ${inStock ? 'text-green-400' : 'text-red-400'}`}>
              {inStock ? `${variant.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Quantity + Add to Cart */}
          {inStock && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3 bg-dark-700 rounded-xl px-3 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(variant.stock, quantity + 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-dark-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={addToCartMutation.isPending}
                className="btn-primary flex-1 !py-3.5"
                id="add-to-cart-btn"
              >
                <ShoppingCart className="w-5 h-5" />
                {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}

          {/* Total Price */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-dark-200">Total:</span>
              <span className="font-display text-2xl font-bold gradient-text">
                ₹{(variant?.price || 0) * quantity}
              </span>
            </div>
          </div>

          {/* Tags */}
          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-dark-700 text-dark-200 text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <section className="border-t border-dark-600 pt-10">
        <h2 className="font-display text-2xl font-bold mb-6">
          Customer <span className="gradient-text">Reviews</span>
        </h2>

        {/* Review Form */}
        {isAuthenticated && (
          <form onSubmit={handleReviewSubmit} className="card p-6 mb-8">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <div className="mb-4">
              <label className="block text-sm text-dark-200 mb-2">Rating</label>
              <StarRating
                rating={reviewForm.rating}
                onRate={(r) => setReviewForm({ ...reviewForm, rating: r })}
                interactive
                size={24}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-dark-200 mb-2">Comment</label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="input min-h-[100px] resize-none"
                placeholder="Share your experience..."
                id="review-comment"
              />
            </div>
            <button
              type="submit"
              disabled={addReviewMutation.isPending}
              className="btn-primary"
            >
              {addReviewMutation.isPending ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {reviewsData?.reviews?.length === 0 && (
            <p className="text-dark-300 text-center py-8">No reviews yet. Be the first!</p>
          )}
          {reviewsData?.reviews?.map((review) => (
            <div key={review._id} className="card p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full fire-gradient flex items-center justify-center">
                    <span className="text-sm font-bold text-black">{review.user?.name?.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{review.user?.name}</p>
                    <p className="text-xs text-dark-300">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <StarRating rating={review.rating} size={14} />
              </div>
              {review.comment && <p className="text-dark-200 text-sm mt-2">{review.comment}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
