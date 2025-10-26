import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@gmail.com' },
    update: {},
    create: {
      email: 'admin@gmail.com',
      password: hashedPassword,
      name: 'Admin User',
    },
  });

  console.log('Created admin:', admin.email);

  // Create categories
  const webDev = await prisma.category.upsert({
    where: { slug: 'web-development' },
    update: {},
    create: {
      name: 'Web Development',
      slug: 'web-development',
      description: 'Everything about web development',
    },
  });

  const mobile = await prisma.category.upsert({
    where: { slug: 'mobile-development' },
    update: {},
    create: {
      name: 'Mobile Development',
      slug: 'mobile-development',
      description: 'Mobile app development tutorials',
    },
  });

  const ai = await prisma.category.upsert({
    where: { slug: 'artificial-intelligence' },
    update: {},
    create: {
      name: 'Artificial Intelligence',
      slug: 'artificial-intelligence',
      description: 'AI and Machine Learning content',
    },
  });

  console.log('Created categories');

  // Create subcategories
  const react = await prisma.subcategory.upsert({
    where: { slug: 'react' },
    update: {},
    create: {
      name: 'React',
      slug: 'react',
      description: 'React.js tutorials and guides',
      categoryId: webDev.id,
    },
  });

  const nextjs = await prisma.subcategory.upsert({
    where: { slug: 'nextjs' },
    update: {},
    create: {
      name: 'Next.js',
      slug: 'nextjs',
      description: 'Next.js framework guides',
      categoryId: webDev.id,
    },
  });

  const nodejs = await prisma.subcategory.upsert({
    where: { slug: 'nodejs' },
    update: {},
    create: {
      name: 'Node.js',
      slug: 'nodejs',
      description: 'Node.js backend development',
      categoryId: webDev.id,
    },
  });

  const reactNative = await prisma.subcategory.upsert({
    where: { slug: 'react-native' },
    update: {},
    create: {
      name: 'React Native',
      slug: 'react-native',
      description: 'React Native mobile development',
      categoryId: mobile.id,
    },
  });

  const flutter = await prisma.subcategory.upsert({
    where: { slug: 'flutter' },
    update: {},
    create: {
      name: 'Flutter',
      slug: 'flutter',
      description: 'Flutter mobile development',
      categoryId: mobile.id,
    },
  });

  const machineLearning = await prisma.subcategory.upsert({
    where: { slug: 'machine-learning' },
    update: {},
    create: {
      name: 'Machine Learning',
      slug: 'machine-learning',
      description: 'ML algorithms and techniques',
      categoryId: ai.id,
    },
  });

  console.log('Created subcategories');

  // Create sample blogs
  await prisma.blog.upsert({
    where: { slug: 'getting-started-with-nextjs-16' },
    update: {},
    create: {
      title: 'Getting Started with Next.js 16',
      slug: 'getting-started-with-nextjs-16',
      excerpt: 'Learn how to build modern web applications with Next.js 16 and the App Router.',
      content: `# Getting Started with Next.js 16

Next.js 16 introduces powerful new features that make building web applications easier than ever. In this comprehensive guide, we'll explore the latest features and best practices.

## Key Features

- **App Router**: The new routing system
- **Server Components**: Improved performance
- **Streaming**: Better user experience
- **Suspense**: Elegant loading states

## Installation

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

## Creating Your First Page

With the App Router, creating pages is intuitive and straightforward. Simply create a \`page.tsx\` file in your app directory.

\`\`\`tsx
export default function HomePage() {
  return <h1>Welcome to Next.js 16!</h1>
}
\`\`\`

## Conclusion

Next.js 16 represents a significant step forward in web development. Its powerful features and developer experience make it an excellent choice for modern web applications.`,
      coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
      published: true,
      featured: true,
      categoryId: webDev.id,
      subcategoryId: nextjs.id,
      tags: ['nextjs', 'react', 'tutorial', 'web-development'],
      author: 'Tech Blog Team',
    },
  });

  await prisma.blog.upsert({
    where: { slug: 'react-19-new-features' },
    update: {},
    create: {
      title: 'React 19: New Features and Updates',
      slug: 'react-19-new-features',
      excerpt: 'Discover the exciting new features coming in React 19.',
      content: `# React 19: New Features and Updates

React 19 brings several exciting updates that will change how we build applications.

## What's New?

1. **Automatic Batching**: Improved performance
2. **Transitions**: Smooth UI updates
3. **Suspense Improvements**: Better data fetching
4. **Server Components**: Revolutionary approach

## Example Usage

\`\`\`tsx
import { useState, useTransition } from 'react';

function SearchComponent() {
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    startTransition(() => {
      setQuery(e.target.value);
    });
  };

  return (
    <input 
      value={query} 
      onChange={handleChange}
      disabled={isPending}
    />
  );
}
\`\`\`

Stay tuned for more updates!`,
      coverImage: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800',
      published: true,
      featured: true,
      categoryId: webDev.id,
      subcategoryId: react.id,
      tags: ['react', 'javascript', 'update', 'features'],
      author: 'Tech Blog Team',
    },
  });

  await prisma.blog.upsert({
    where: { slug: 'building-rest-apis-with-nodejs' },
    update: {},
    create: {
      title: 'Building REST APIs with Node.js',
      slug: 'building-rest-apis-with-nodejs',
      excerpt: 'A comprehensive guide to building scalable REST APIs with Node.js and Express.',
      content: `# Building REST APIs with Node.js

Node.js is perfect for building fast and scalable REST APIs. Let's explore best practices.

## Setup

\`\`\`bash
npm init -y
npm install express cors helmet
\`\`\`

## Creating Your API

\`\`\`javascript
const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

## Best Practices

1. Use proper error handling
2. Implement authentication
3. Validate input data
4. Use environment variables
5. Document your API

Happy coding!`,
      coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800',
      published: true,
      categoryId: webDev.id,
      subcategoryId: nodejs.id,
      tags: ['nodejs', 'api', 'backend', 'express'],
      author: 'Tech Blog Team',
    },
  });

  await prisma.blog.upsert({
    where: { slug: 'introduction-to-machine-learning' },
    update: {},
    create: {
      title: 'Introduction to Machine Learning',
      slug: 'introduction-to-machine-learning',
      excerpt: 'Start your journey into the world of machine learning and AI.',
      content: `# Introduction to Machine Learning

Machine Learning is transforming how we solve problems. Let's dive into the basics.

## What is Machine Learning?

Machine Learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed.

## Types of Machine Learning

1. **Supervised Learning**: Learning from labeled data
2. **Unsupervised Learning**: Finding patterns in unlabeled data
3. **Reinforcement Learning**: Learning through trial and error

## Getting Started

\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

# Load your data
X, y = load_data()

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train the model
model = LinearRegression()
model.fit(X_train, y_train)

# Make predictions
predictions = model.predict(X_test)
\`\`\`

Keep learning!`,
      coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      published: true,
      featured: true,
      categoryId: ai.id,
      subcategoryId: machineLearning.id,
      tags: ['machine-learning', 'ai', 'python', 'tutorial'],
      author: 'Tech Blog Team',
    },
  });

  console.log('Created sample blogs');
  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

