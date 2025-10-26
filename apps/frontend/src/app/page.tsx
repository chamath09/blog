import { blogApi, categoryApi } from '@/lib/api-client';
import { Blog, Category } from '@/types';
import BlogCard from '@/components/BlogCard';
import CategoryCard from '@/components/CategoryCard';
import Hero from '@/components/Hero';

async function getBlogs() {
  try {
    const blogs = await blogApi.getAll({ published: true });
    return blogs;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

async function getCategories() {
  try {
    const categories = await categoryApi.getAll();
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function HomePage() {
  const blogs: Blog[] = await getBlogs();
  const categories: Category[] = await getCategories();

  const featuredBlogs = blogs.filter((blog) => blog.featured).slice(0, 3);
  const recentBlogs = blogs.slice(0, 6);

  return (
    <div>
      <Hero />

      {/* Featured Blogs */}
      {featuredBlogs.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container">
            <h2 className="text-3xl font-bold mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold mb-8">Explore Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Blogs */}
      {recentBlogs.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container">
            <h2 className="text-3xl font-bold mb-8">Recent Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

