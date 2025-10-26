export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  subcategories?: Subcategory[];
  _count?: {
    blogs: number;
  };
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  categoryId: string;
  category?: Category;
  createdAt: string;
  updatedAt: string;
  _count?: {
    blogs: number;
  };
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  published: boolean;
  featured: boolean;
  views: number;
  categoryId: string;
  category: Category;
  subcategoryId: string | null;
  subcategory: Subcategory | null;
  tags: string[];
  author: string | null;
  createdAt: string;
  updatedAt: string;
}

