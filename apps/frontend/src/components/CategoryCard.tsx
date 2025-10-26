import Link from 'next/link';
import { Category } from '@/types';
import { ChevronRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const blogCount = category._count?.blogs || 0;

  return (
    <Link href={`/category/${category.slug}`}>
      <div className="card group cursor-pointer">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold group-hover:text-primary-600 transition-colors">
            {category.name}
          </h3>
          <ChevronRight className="text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
        </div>

        {category.description && (
          <p className="text-gray-600 mb-4">{category.description}</p>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {blogCount} {blogCount === 1 ? 'article' : 'articles'}
          </span>

          {category.subcategories && category.subcategories.length > 0 && (
            <span className="text-sm text-gray-500">
              {category.subcategories.length} subcategories
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

