import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categoryAPI, blogAPI } from '@/lib/api';
import { Category, Blog } from '@/types';
import BlogCard from '@/components/BlogCard';
import { ArrowLeft } from 'lucide-react';

async function getCategory(slug: string) {
  try {
    const response = await categoryAPI.getBySlug(slug);
    return response.data;
  } catch (error) {
    return null;
  }
}

async function getCategoryBlogs(categoryId: string) {
  try {
    const response = await blogAPI.getAll({ published: true, categoryId });
    return response.data;
  } catch (error) {
    return [];
  }
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category: Category | null = await getCategory(params.slug);

  if (!category) {
    notFound();
  }

  const blogs: Blog[] = await getCategoryBlogs(category.id);

  return (
    <div className="py-12">
      <div className="container">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Categories
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.name}</h1>
          {category.description && (
            <p className="text-xl text-gray-600">{category.description}</p>
          )}
          <p className="text-gray-500 mt-2">
            {blogs.length} {blogs.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {/* Subcategories */}
        {category.subcategories && category.subcategories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Subcategories</h2>
            <div className="flex flex-wrap gap-3">
              {category.subcategories.map((subcategory) => (
                <Link
                  key={subcategory.id}
                  href={`/subcategory/${subcategory.slug}`}
                  className="text-sm text-gray-700 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                  {subcategory.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Blogs */}
        {blogs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No articles found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

