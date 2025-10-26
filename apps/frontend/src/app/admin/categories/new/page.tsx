'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { categoryAPI, subcategoryAPI } from '@/lib/api';
import AdminLayout from '@/components/admin/AdminLayout';
import toast from 'react-hot-toast';
import { ArrowLeft, Plus, X } from 'lucide-react';
import Link from 'next/link';

export default function NewCategoryPage() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  const [categoryData, setCategoryData] = useState({
    name: '',
    description: '',
  });

  const [subcategories, setSubcategories] = useState<{ name: string; description: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  const addSubcategory = () => {
    setSubcategories([...subcategories, { name: '', description: '' }]);
  };

  const removeSubcategory = (index: number) => {
    setSubcategories(subcategories.filter((_, i) => i !== index));
  };

  const updateSubcategory = (index: number, field: 'name' | 'description', value: string) => {
    const updated = [...subcategories];
    updated[index][field] = value;
    setSubcategories(updated);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Create category
      const categoryRes = await categoryAPI.create(categoryData);
      const createdCategory = categoryRes.data;

      // Create subcategories
      const validSubcategories = subcategories.filter((sub) => sub.name.trim());
      
      if (validSubcategories.length > 0) {
        await Promise.all(
          validSubcategories.map((sub) =>
            subcategoryAPI.create({
              ...sub,
              categoryId: createdCategory.id,
            })
          )
        );
      }

      toast.success('Category created successfully!');
      router.push('/admin/categories');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create category');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <AdminLayout>
      <Link
        href="/admin/categories"
        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft size={20} />
        Back to Categories
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Category</h1>
        <p className="text-gray-600">Add a new category with optional subcategories</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Category Information</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                value={categoryData.name}
                onChange={(e) => setCategoryData({ ...categoryData, name: e.target.value })}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={categoryData.description}
                onChange={(e) => setCategoryData({ ...categoryData, description: e.target.value })}
                className="input"
                rows={3}
                placeholder="Brief description of this category"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Subcategories (Optional)</h2>
            <button
              type="button"
              onClick={addSubcategory}
              className="btn btn-secondary px-4 py-2 inline-flex items-center gap-2"
            >
              <Plus size={18} />
              Add Subcategory
            </button>
          </div>

          {subcategories.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No subcategories yet. Click "Add Subcategory" to create one.
            </p>
          ) : (
            <div className="space-y-4">
              {subcategories.map((sub, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 space-y-3">
                      <input
                        type="text"
                        value={sub.name}
                        onChange={(e) => updateSubcategory(index, 'name', e.target.value)}
                        className="input"
                        placeholder="Subcategory name"
                      />
                      <input
                        type="text"
                        value={sub.description}
                        onChange={(e) => updateSubcategory(index, 'description', e.target.value)}
                        className="input"
                        placeholder="Description (optional)"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSubcategory(index)}
                      className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary px-8 py-3 text-base font-semibold"
          >
            {isLoading ? 'Creating...' : 'Create Category'}
          </button>
          <Link
            href="/admin/categories"
            className="btn btn-secondary px-8 py-3 text-base font-semibold"
          >
            Cancel
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}

