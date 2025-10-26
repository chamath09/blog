import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
      <div className="container">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to TechBlog
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Explore the latest trends in web development, mobile apps, and artificial intelligence. 
            Stay ahead with expert tutorials and insights.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/blogs"
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Explore Blogs
            </Link>
            <Link
              href="/categories"
              className="bg-primary-700 hover:bg-primary-800 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

