import Link from 'next/link';
import Image from 'next/image';
import { Blog } from '@/types';
import { formatDate, truncate } from '@/lib/utils';
import { Calendar, Eye } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <article className="card group cursor-pointer">
      <Link href={`/blog/${blog.slug}`}>
        {blog.coverImage && (
          <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-xl">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        )}

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
            {blog.category.name}
          </span>
          {blog.subcategory && (
            <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {blog.subcategory.name}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
          {blog.title}
        </h3>

        {blog.excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-2">
            {truncate(blog.excerpt, 120)}
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye size={16} />
            <span>{blog.views} views</span>
          </div>
        </div>

        {blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {blog.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}

