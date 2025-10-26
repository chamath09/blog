import { blogAPI } from '@/lib/api';
import { Blog } from '@/types';
import BlogCard from '@/components/BlogCard';

async function getBlogs() {
  try {
    const response = await blogAPI.getAll({ published: true });
    return response.data;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export default async function BlogsPage() {
  const blogs: Blog[] = await getBlogs();

  return (
    <div className="py-12">
      <div className="container">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Blogs</h1>
          <p className="text-xl text-gray-600">
            Explore our collection of technology articles and tutorials
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No blogs found.</p>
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

