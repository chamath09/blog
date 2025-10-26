import { notFound } from 'next/navigation';
import Link from 'next/link';
import { subcategoryAPI, blogAPI } from '@/lib/api';
import { Subcategory, Blog } from '@/types';
import BlogCard from '@/components/BlogCard';
import { ArrowLeft } from 'lucide-react';

async function getSubcategory(slug: string) {
  try {
    const response = await subcategoryAPI.getBySlug(slug);
    return response.data;
  } catch (error) {
    return null;
  }
}

async function getSubcategoryBlogs(subcategoryId: string) {
  try {
    const response = await blogAPI.getAll({ published: true, subcategoryId });
    return response.data;
  } catch (error) {
    return [];
  }
}

export default async function SubcategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const subcategory: Subcategory | null = await getSubcategory(params.slug);

  if (!subcategory) {
    notFound();
  }

  const blogs: Blog[] = await getSubcategoryBlogs(subcategory.id);

  return (
    <div className="py-12">
      <div className="container">
        <Link
          href={`/category/${subcategory.category?.slug}`}
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft size={20} />
          Back to {subcategory.category?.name}
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-2 rounded-full">
              {subcategory.category?.name}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{subcategory.name}</h1>
          {subcategory.description && (
            <p className="text-xl text-gray-600">{subcategory.description}</p>
          )}
          <p className="text-gray-500 mt-2">
            {blogs.length} {blogs.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {/* Blogs */}
        {blogs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No articles found in this subcategory.</p>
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

