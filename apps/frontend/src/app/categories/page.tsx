import { categoryAPI } from '@/lib/api';
import { Category } from '@/types';
import CategoryCard from '@/components/CategoryCard';

async function getCategories() {
  try {
    const response = await categoryAPI.getAll();
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function CategoriesPage() {
  const categories: Category[] = await getCategories();

  return (
    <div className="py-12">
      <div className="container">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Categories</h1>
          <p className="text-xl text-gray-600">
            Browse articles by category
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No categories found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

