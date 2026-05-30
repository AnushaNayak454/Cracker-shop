import { useState } from 'react';
import { Plus, Edit, Trash2, X, Save, FolderOpen } from 'lucide-react';
import { useAdminCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '../../hooks/useCategories';
import Loader from '../../components/ui/Loader';

export default function ManageCategories() {
  const { data, isLoading } = useAdminCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', image: '', isActive: true });

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: '', description: '', image: '', isActive: true });
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || '', image: cat.image || '', isActive: cat.isActive });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMutation.mutate({ id: editingId, data: form }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(form, { onSuccess: () => setShowModal(false) });
    }
  };

  if (isLoading) return <Loader size="lg" text="Loading categories..." />;

  const categories = data?.categories || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold">
            Manage <span className="gradient-text">Categories</span>
          </h1>
          <p className="text-dark-200 mt-1">{categories.length} categories total</p>
        </div>
        <button onClick={openCreate} className="btn-primary" id="add-category-btn">
          <Plus className="w-5 h-5" /> Add Category
        </button>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat._id} className="card p-5 animate-fade-in">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full fire-gradient flex items-center justify-center">
                      <FolderOpen className="w-5 h-5 text-black" />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">{cat.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${cat.isActive ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                    {cat.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => openEdit(cat)} className="p-2 rounded-lg hover:bg-dark-700 text-dark-200 hover:text-fire-400 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { if (confirm('Delete this category?')) deleteMutation.mutate(cat._id); }}
                  className="p-2 rounded-lg hover:bg-dark-700 text-dark-200 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            {cat.description && <p className="text-sm text-dark-300 line-clamp-2">{cat.description}</p>}
            <p className="text-xs text-dark-400 mt-2">Slug: {cat.slug}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-dark-800 rounded-2xl border border-dark-600 w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between p-5 border-b border-dark-600">
              <h2 className="font-display font-bold text-lg">
                {editingId ? 'Edit Category' : 'Add Category'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-dark-700 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input min-h-[80px] resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-dark-100">Image URL</label>
                <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input" placeholder="https://..." />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 accent-fire-500" />
                <span className="text-sm">Active</span>
              </label>
              <button type="submit" disabled={createMutation.isPending || updateMutation.isPending} className="btn-primary w-full !py-3">
                <Save className="w-5 h-5" />
                {editingId ? 'Update Category' : 'Create Category'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
