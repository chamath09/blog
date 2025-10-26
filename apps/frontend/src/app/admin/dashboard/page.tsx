'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { blogApi, categoryApi } from '@/lib/api-client';
import { Blog, Category } from '@/types';
import AdminLayout from '@/components/admin/AdminLayout';
import Link from 'next/link';
import { Plus, FileText, FolderOpen, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { ROUTES } from '@/constants';

export default function AdminDashboard() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
      return;
    }

    fetchData();
  }, [isAuthenticated, router]);

  const fetchData = async () => {
    try {
      const [blogs, categories] = await Promise.all([
        blogApi.getAll(),
        categoryApi.getAll(),
      ]);

      setBlogs(blogs);
      setCategories(categories);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  const totalBlogs = blogs.length;
  const publishedBlogs = blogs.filter((b) => b.published).length;
  const totalCategories = categories.length;
  const totalViews = blogs.reduce((sum, blog) => sum + blog.views, 0);

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name || user?.email}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">Total Blogs</p>
              <p className="text-3xl font-bold">{totalBlogs}</p>
            </div>
            <FileText size={40} className="text-blue-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">Published</p>
              <p className="text-3xl font-bold">{publishedBlogs}</p>
            </div>
            <FileText size={40} className="text-green-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Categories</p>
              <p className="text-3xl font-bold">{totalCategories}</p>
            </div>
            <FolderOpen size={40} className="text-purple-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm mb-1">Total Views</p>
              <p className="text-3xl font-bold">{totalViews}</p>
            </div>
            <Eye size={40} className="text-orange-200" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/blogs/new"
            className="btn btn-primary px-6 py-3 inline-flex items-center gap-2"
          >
            <Plus size={20} />
            Create New Blog
          </Link>
          <Link
            href="/admin/categories/new"
            className="btn btn-secondary px-6 py-3 inline-flex items-center gap-2"
          >
            <Plus size={20} />
            Add Category
          </Link>
        </div>
      </div>

      {/* Recent Blogs */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Blogs</h2>
          <Link href="/admin/blogs" className="text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>

        {isLoading ? (
          <p className="text-gray-500">Loading...</p>
        ) : blogs.length === 0 ? (
          <p className="text-gray-500">No blogs yet. Create your first blog!</p>
        ) : (
          <div className="space-y-3">
            {blogs.slice(0, 5).map((blog) => (
              <div
                key={blog.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{blog.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span>{blog.category.name}</span>
                    <span>•</span>
                    <span>{blog.views} views</span>
                    <span>•</span>
                    <span className={blog.published ? 'text-green-600' : 'text-orange-600'}>
                      {blog.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/admin/blogs/${blog.id}/edit`}
                  className="btn btn-secondary px-4 py-2 text-sm"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

