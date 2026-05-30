import { useState } from 'react';
import { Plus, Edit, Trash2, X, Save, Package } from 'lucide-react';
import { useAdminProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useCategories';
import Loader from '../../components/ui/Loader';

const emptyProduct = {
  name: '',
  description: '',
  category: '',
  images: [''],
  variants: [{ type: '', quantity: 1, price: 0, stock: 0 }],
  tags: '',
  isActive: true,
};

export default function ManageProducts() {
  const { data, isLoading } = useAdminProducts();
  const { data: categoriesData } = useCategories();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProduct);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyProduct);
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      category: product.category?._id || product.category,
      images: product.images?.length > 0 ? product.images : [''],
      variants: product.variants.map((v) => ({ type: v.type, quantity: v.quantity, price: v.price, stock: v.stock })),
      tags: product.tags?.join(', ') || '',
      isActive: product.isActive,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      images: form.images.filter(Boolean),
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: payload }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(payload, { onSuccess: () => setShowModal(false) });
    }
  };

  const addVariant = () => {
    setForm({ ...form, variants: [...form.variants, { type: '', quantity: 1, price: 0, stock: 0 }] });
  };

  const removeVariant = (index) => {
    if (form.variants.length === 1) return;
    setForm({ ...form, variants: form.variants.filter((_, i) => i !== index) });
  };

  const updateVariant = (index, field, value) => {
    const variants = [...form.variants];
    variants[index] = { ...variants[index], [field]: value };
    setForm({ ...form, variants });
  };

  if (isLoading) return <Loader size="lg" text="Loading products..." />;

  const products = data?.products || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">
            Manage <span className="gradient-text">Products</span>
          </h1>
          <p className="text-dark-200 mt-1">{products.length} products total</p>
        </div>
        <button onClick={openCreate} className="btn-primary" id="add-product-btn">
          <Plus className="w-5 h-5" /> Add Product
        </button>
      </div>

      {/* Products Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600">
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Product</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Category</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Price</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Stock</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-dark-200 uppercase">Status</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-dark-200 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b border-dark-700 hover:bg-dark-700/50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0] || 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=100'}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                        <p className="text-xs text-dark-300">{product.variants?.length} variant(s)</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-dark-200">{product.category?.name}</td>
                  <td className="px-5 py-3 text-sm">₹{product.variants?.[0]?.price}</td>
                  <td className="px-5 py-3 text-sm">
                    {product.variants?.reduce((t, v) => t + v.stock, 0)}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${product.isActive ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(product)} className="p-2 rounded-lg hover:bg-dark-600 text-dark-200 hover:text-fire-400 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { if (confirm('Delete this product?')) deleteMutation.mutate(product._id); }}
                        className="p-2 rounded-lg hover:bg-dark-600 text-dark-200 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-dark-800 rounded-2xl border border-dark-600 w-full max-w-2xl max-h-[90vh] overflow-auto animate-fade-in">
            <div className="flex items-center justify-between p-5 border-b border-dark-600">
              <h2 className="font-display font-bold text-lg">
                {editingId ? 'Edit Product' : 'Add Product'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-dark-700 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-1.5 text-dark-100">Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" required />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-1.5 text-dark-100">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input min-h-[80px] resize-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-dark-100">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" required>
                    <option value="">Select category</option>
                    {categoriesData?.categories?.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-dark-100">Image URL</label>
                  <input value={form.images[0]} onChange={(e) => setForm({ ...form, images: [e.target.value] })} className="input" placeholder="https://..." />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-1.5 text-dark-100">Tags (comma separated)</label>
                  <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input" placeholder="diwali, popular, safe" />
                </div>
              </div>

              {/* Variants */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-dark-100">Variants</label>
                  <button type="button" onClick={addVariant} className="text-xs text-fire-400 hover:text-fire-300 flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Add Variant
                  </button>
                </div>
                <div className="space-y-3">
                  {form.variants.map((v, i) => (
                    <div key={i} className="glass rounded-xl p-3 grid grid-cols-2 sm:grid-cols-5 gap-2 items-end">
                      <div className="col-span-2 sm:col-span-1">
                        <label className="text-xs text-dark-300">Type</label>
                        <input value={v.type} onChange={(e) => updateVariant(i, 'type', e.target.value)} className="input text-sm !py-2" placeholder="Family Pack" required />
                      </div>
                      <div>
                        <label className="text-xs text-dark-300">Qty</label>
                        <input type="number" value={v.quantity} onChange={(e) => updateVariant(i, 'quantity', +e.target.value)} className="input text-sm !py-2" min="1" required />
                      </div>
                      <div>
                        <label className="text-xs text-dark-300">Price (₹)</label>
                        <input type="number" value={v.price} onChange={(e) => updateVariant(i, 'price', +e.target.value)} className="input text-sm !py-2" min="0" required />
                      </div>
                      <div>
                        <label className="text-xs text-dark-300">Stock</label>
                        <input type="number" value={v.stock} onChange={(e) => updateVariant(i, 'stock', +e.target.value)} className="input text-sm !py-2" min="0" required />
                      </div>
                      <div className="flex items-end">
                        {form.variants.length > 1 && (
                          <button type="button" onClick={() => removeVariant(i)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active toggle */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 accent-fire-500"
                />
                <span className="text-sm">Active (visible to customers)</span>
              </label>

              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="btn-primary w-full !py-3"
              >
                <Save className="w-5 h-5" />
                {editingId ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
