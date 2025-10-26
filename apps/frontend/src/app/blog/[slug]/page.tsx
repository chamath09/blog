import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogAPI } from '@/lib/api';
import { Blog } from '@/types';
import { formatDate } from '@/lib/utils';
import { Calendar, Eye, ArrowLeft, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import BlogCard from '@/components/BlogCard';

async function getBlog(slug: string) {
  try {
    const response = await blogAPI.getBySlug(slug);
    return response.data;
  } catch (error) {
    return null;
  }
}

async function getRelatedBlogs(slug: string) {
  try {
    const response = await blogAPI.getRelated(slug, 3);
    return response.data;
  } catch (error) {
    return [];
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const blog: Blog | null = await getBlog(params.slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs: Blog[] = await getRelatedBlogs(params.slug);

  return (
    <div className="py-12">
      <div className="container">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Blogs
        </Link>

        <article className="max-w-4xl mx-auto">
          {/* Cover Image */}
          {blog.coverImage && (
            <div className="relative h-[400px] rounded-2xl overflow-hidden mb-8">
              <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Category & Subcategory */}
          <div className="flex items-center gap-3 mb-4">
            <Link href={`/category/${blog.category.slug}`}>
              <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-2 rounded-full hover:bg-primary-100 transition-colors">
                {blog.category.name}
              </span>
            </Link>
            {blog.subcategory && (
              <Link href={`/subcategory/${blog.subcategory.slug}`}>
                <span className="text-sm text-gray-700 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
                  {blog.subcategory.name}
                </span>
              </Link>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{blog.title}</h1>

          {/* Meta Information */}
          <div className="flex items-center gap-6 mb-8 text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={18} />
              <span>{blog.views} views</span>
            </div>
            {blog.author && (
              <div className="flex items-center gap-2">
                <span>By {blog.author}</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </div>

          {/* Tags */}
          {blog.tags.length > 0 && (
            <div className="border-t border-gray-200 pt-8 mb-12">
              <div className="flex items-center gap-3 flex-wrap">
                <Tag size={20} className="text-gray-500" />
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm text-gray-700 bg-gray-100 px-4 py-2 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Related Blogs */}
        {relatedBlogs.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <BlogCard key={relatedBlog.id} blog={relatedBlog} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

