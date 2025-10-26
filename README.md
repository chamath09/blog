# 🚀 TechBlog - Modern Full-Stack Blog Platform

A feature-rich, production-ready tech blog platform built with 2025 industry standards featuring Next.js 16, NestJS, Prisma, and PostgreSQL.

## ✨ Features

### Frontend
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Next.js 16 with App Router and Server Components
- 🎯 TypeScript for type safety
- 📱 Mobile-first responsive design
- 🔍 SEO-optimized pages
- 🎭 Beautiful markdown rendering
- 🌟 Featured blog posts
- 🏷️ Tag-based filtering
- 📊 Blog view counter

### Backend
- 🔒 Secure JWT authentication
- 📝 RESTful API with NestJS
- 🗄️ PostgreSQL database with Prisma ORM
- 🔐 Password hashing with bcrypt
- ✅ Input validation
- 🛡️ CORS protection
- 🎯 TypeScript throughout

### Admin Panel
- 📊 Beautiful dashboard with statistics
- ✍️ Create and edit blog posts with markdown
- 🗂️ Category and subcategory management
- 🔖 Tag management
- 📸 Cover image support
- 👁️ Publish/unpublish blogs
- ⭐ Feature blogs on homepage
- 📈 View analytics

### Content Organization
- 📁 Categories for blog organization
- 🔖 Subcategories for detailed classification
- 🏷️ Multiple tags per blog
- 🔗 SEO-friendly slug-based URLs
- 🔄 Related blog suggestions

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Markdown:** React Markdown
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

### Backend
- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT with Passport
- **Validation:** Class Validator
- **Password Hashing:** bcryptjs

### Package Manager
- **pnpm** (monorepo workspace)

## 📋 Prerequisites

- Node.js 20.x or higher
- pnpm 9.x or higher
- PostgreSQL 14.x or higher

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd tech-blog
```

### 2. Create Database

Create a PostgreSQL database:

```bash
createdb techblog
```

### 3. One-Command Setup (Recommended)

```bash
pnpm run setup:all
```

This single command will:
- ✅ Install all dependencies
- ✅ Create environment files
- ✅ Generate Prisma client
- ✅ Run migrations
- ✅ Seed sample data

### 4. Manual Setup (Alternative)

If you prefer step-by-step setup:

```bash
# Install dependencies
pnpm install

# Create environment files
pnpm run setup

# Setup database
pnpm run prisma:generate
pnpm run prisma:migrate
pnpm run db:seed
```

#### Environment Files Created

**Backend (`apps/backend/.env`):**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"
JWT_SECRET="techblog-super-secret-jwt-key-change-in-production-2025"
JWT_EXPIRES_IN="7d"
PORT=4000
FRONTEND_URL="http://localhost:3000"
NODE_ENV="development"
```

**Frontend (`apps/frontend/.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

**Note:** Update `DATABASE_URL` with your PostgreSQL credentials if needed.

This will create:
- Admin user: `admin@gmail.com` / `Admin@123`
- Sample categories and subcategories
- Sample blog posts

### 5. Start Development Servers

```bash
# Start both frontend and backend
pnpm run dev

# Or start individually:
pnpm run dev:frontend  # Frontend on http://localhost:3000
pnpm run dev:backend   # Backend on http://localhost:4000
```

## 📱 Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000/api
- **Admin Panel:** http://localhost:3000/admin/login

### Admin Credentials
- **Email:** admin@gmail.com
- **Password:** Admin@123

## 📁 Project Structure

```
tech-blog/
├── apps/
│   ├── backend/                 # NestJS Backend
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Database schema
│   │   │   └── seed.ts         # Database seeder
│   │   └── src/
│   │       ├── auth/           # Authentication module
│   │       ├── blog/           # Blog module
│   │       ├── category/       # Category module
│   │       ├── subcategory/    # Subcategory module
│   │       ├── prisma/         # Prisma service
│   │       ├── app.module.ts   # Root module
│   │       └── main.ts         # Entry point
│   │
│   └── frontend/               # Next.js Frontend
│       └── src/
│           ├── app/            # App Router pages
│           │   ├── admin/      # Admin panel
│           │   ├── blog/       # Blog detail page
│           │   ├── blogs/      # All blogs page
│           │   ├── category/   # Category pages
│           │   └── subcategory/# Subcategory pages
│           ├── components/     # React components
│           │   ├── admin/      # Admin components
│           │   ├── BlogCard.tsx
│           │   ├── CategoryCard.tsx
│           │   ├── Footer.tsx
│           │   ├── Hero.tsx
│           │   └── Navbar.tsx
│           ├── lib/            # Utilities
│           │   ├── api.ts      # API client
│           │   └── utils.ts    # Helper functions
│           ├── store/          # State management
│           │   └── authStore.ts
│           └── types/          # TypeScript types
│               └── index.ts
│
├── package.json                # Root package.json
└── pnpm-workspace.yaml        # pnpm workspace config
```

## 🔑 Key Features Explained

### Blog Management

1. **Create Blog Post**
   - Navigate to Admin Panel → Blogs → Create Blog
   - Fill in title, content (Markdown supported), excerpt
   - Select category and optional subcategory
   - Add tags, cover image, and author
   - Toggle publish and featured status

2. **Edit Blog Post**
   - Go to Admin Panel → Blogs
   - Click edit icon on any blog
   - Update fields and save

3. **Delete Blog Post**
   - Go to Admin Panel → Blogs
   - Click delete icon and confirm

### Category Management

1. **Create Category**
   - Navigate to Admin Panel → Categories → Add Category
   - Enter category name and description
   - Optionally add subcategories
   - Save category

2. **View Categories**
   - Public: `/categories`
   - Admin: Admin Panel → Categories

### Slug-Based Routing

All content uses SEO-friendly slugs:
- Blogs: `/blog/getting-started-with-nextjs-16`
- Categories: `/category/web-development`
- Subcategories: `/subcategory/react`

## 🔧 Available Scripts

### Root Level

```bash
pnpm run setup            # Create environment files
pnpm run setup:all        # Complete setup (install + env + db)
pnpm run dev              # Start both frontend and backend
pnpm run build            # Build both applications
pnpm run dev:frontend     # Start frontend only
pnpm run dev:backend      # Start backend only
pnpm run prisma:generate  # Generate Prisma client
pnpm run prisma:migrate   # Run database migrations
pnpm run prisma:studio    # Open Prisma Studio
pnpm run db:seed          # Seed the database
```

### Frontend (apps/frontend)

```bash
pnpm run dev              # Start dev server
pnpm run build            # Build for production
pnpm run start            # Start production server
pnpm run lint             # Run ESLint
```

### Backend (apps/backend)

```bash
pnpm run start:dev        # Start dev server with watch mode
pnpm run build            # Build for production
pnpm run start:prod       # Start production server
pnpm run prisma:generate  # Generate Prisma client
pnpm run prisma:migrate   # Run migrations
pnpm run prisma:studio    # Open Prisma Studio
pnpm run db:seed          # Seed database
```

## 🎨 Customization

### Change Colors

Edit `apps/frontend/tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Change these values to your brand colors
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
  },
}
```

### Add New Features

1. **Backend:** Create new modules in `apps/backend/src/`
2. **Frontend:** Add new pages in `apps/frontend/src/app/`
3. **Types:** Update `apps/frontend/src/types/index.ts`
4. **API:** Update `apps/frontend/src/lib/api.ts`

## 📊 Database Schema

### Models

- **Admin:** Admin users with authentication
- **Category:** Top-level blog categories
- **Subcategory:** Nested subcategories
- **Blog:** Blog posts with full content

### Relationships

- Category → Subcategories (One-to-Many)
- Category → Blogs (One-to-Many)
- Subcategory → Blogs (One-to-Many)

## 🔒 Authentication

The platform uses JWT-based authentication:

1. Admin logs in with email/password
2. Backend validates and returns JWT token
3. Frontend stores token in localStorage and Zustand
4. Token sent with all protected requests
5. Backend validates token via JWT strategy

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile
- `GET /api/auth/verify` - Verify token

### Blogs
- `GET /api/blogs` - Get all blogs (query: published, featured, categoryId, subcategoryId, search)
- `GET /api/blogs/:slug` - Get blog by slug
- `GET /api/blogs/:slug/related` - Get related blogs
- `POST /api/blogs` - Create blog (protected)
- `PATCH /api/blogs/:id` - Update blog (protected)
- `DELETE /api/blogs/:id` - Delete blog (protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category by slug
- `POST /api/categories` - Create category (protected)
- `PATCH /api/categories/:id` - Update category (protected)
- `DELETE /api/categories/:id` - Delete category (protected)

### Subcategories
- `GET /api/subcategories` - Get all subcategories (query: categoryId)
- `GET /api/subcategories/:slug` - Get subcategory by slug
- `POST /api/subcategories` - Create subcategory (protected)
- `PATCH /api/subcategories/:id` - Update subcategory (protected)
- `DELETE /api/subcategories/:id` - Delete subcategory (protected)

## 🚀 Production Deployment

### Frontend (Vercel)

```bash
cd apps/frontend
pnpm run build
# Deploy to Vercel
```

Set environment variables:
- `NEXT_PUBLIC_API_URL` - Your backend API URL

### Backend (Railway/Heroku/DigitalOcean)

```bash
cd apps/backend
pnpm run build
# Deploy to your platform
```

Set environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Strong secret key
- `FRONTEND_URL` - Your frontend URL
- `PORT` - Server port

## 🧪 Testing

```bash
# Frontend tests (add your tests)
cd apps/frontend
pnpm test

# Backend tests (add your tests)
cd apps/backend
pnpm test
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 💡 Tips

1. **Security:** Change JWT secret in production
2. **Database:** Use managed PostgreSQL for production
3. **Images:** Use a CDN like Cloudinary for blog images
4. **Backup:** Regular database backups
5. **Monitoring:** Add error tracking (Sentry)
6. **Analytics:** Add Google Analytics or similar

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
pg_isready

# Verify connection string in .env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

### Port Already in Use
```bash
# Change PORT in backend .env
PORT=4001

# Update frontend API URL
NEXT_PUBLIC_API_URL=http://localhost:4001/api
```

### Prisma Issues
```bash
# Reset database (WARNING: deletes all data)
cd apps/backend
pnpm prisma migrate reset

# Regenerate client
pnpm run prisma:generate
```

## 📧 Support

For issues and questions, please open an issue on GitHub.

## 🎉 Acknowledgments

Built with modern 2025 industry standards using:
- Next.js 16
- NestJS
- Prisma
- PostgreSQL
- TypeScript
- Tailwind CSS

---

**Happy Blogging! 🎉**

