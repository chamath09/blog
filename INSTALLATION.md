# 📦 Complete Installation Guide

This guide covers everything you need to install and set up the TechBlog project.

---

## ✅ Prerequisites

### Required Software

1. **Node.js** (v20.0.0 or higher)
   ```bash
   # Check your version
   node --version
   
   # Download from: https://nodejs.org/
   ```

2. **pnpm** (v9.0.0 or higher)
   ```bash
   # Check if installed
   pnpm --version
   
   # Install globally if needed
   npm install -g pnpm
   ```

3. **PostgreSQL** (v14.0 or higher)
   ```bash
   # Check if installed
   psql --version
   
   # Download from: https://www.postgresql.org/download/
   ```

---

## 🚀 Automated Installation (Recommended)

### One-Line Complete Setup

```bash
pnpm run setup:all
```

This command will:
1. ✅ Install all dependencies
2. ✅ Create environment files
3. ✅ Generate Prisma client
4. ✅ Run database migrations
5. ✅ Seed sample data

**Note:** Make sure PostgreSQL is running and you have created the `techblog` database first!

---

## 📋 Manual Installation (Step-by-Step)

### Step 1: Clone or Extract the Project

```bash
cd tech-blog
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This installs all packages for both frontend and backend using pnpm workspaces.

**Expected time:** 2-3 minutes

### Step 3: Create Database

```bash
# Using createdb command
createdb techblog

# OR using psql
psql -U postgres
CREATE DATABASE techblog;
\q
```

**Troubleshooting:**
- If PostgreSQL is not running, start it first
- Windows: Check Services → PostgreSQL
- Mac: `brew services start postgresql`
- Linux: `sudo systemctl start postgresql`

### Step 4: Create Environment Files

**Option A: Using Setup Script (Recommended)**

```bash
pnpm run setup
```

**Option B: Manual Creation**

Create `apps/backend/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"
JWT_SECRET="techblog-super-secret-jwt-key-change-in-production-2025"
JWT_EXPIRES_IN="7d"
PORT=4000
FRONTEND_URL="http://localhost:3000"
NODE_ENV="development"
```

Create `apps/frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

**Important:** Update `DATABASE_URL` with your PostgreSQL credentials!

### Step 5: Set Up Database Schema

```bash
# Generate Prisma Client
pnpm run prisma:generate

# Run migrations to create tables
pnpm run prisma:migrate

# Seed database with sample data
pnpm run db:seed
```

**What gets created:**
- ✅ Admin user (admin@gmail.com / Admin@123)
- ✅ 3 categories
- ✅ 6 subcategories
- ✅ 4 sample blog posts

### Step 6: Start Development Servers

```bash
# Start both frontend and backend
pnpm run dev
```

**Or start separately:**
```bash
# Terminal 1 - Backend
pnpm run dev:backend

# Terminal 2 - Frontend
pnpm run dev:frontend
```

### Step 7: Verify Installation

Open your browser and check:

1. **Frontend:** http://localhost:3000
   - Should show homepage with sample blogs

2. **Backend API:** http://localhost:4000/api/blogs
   - Should return JSON with blogs

3. **Admin Panel:** http://localhost:3000/admin/login
   - Login with: admin@gmail.com / Admin@123

---

## 🔍 Verification Checklist

After installation, verify everything works:

### Backend Health Check
```bash
# Check API is responding
curl http://localhost:4000/api/blogs

# Expected: JSON array of blogs
```

### Frontend Check
```bash
# Open in browser
# http://localhost:3000

# Should see:
# - Homepage with hero section
# - Featured blogs
# - Categories
# - Recent blogs
```

### Database Check
```bash
# Open Prisma Studio
pnpm run prisma:studio

# Opens at http://localhost:5555
# Should see 4 tables with data:
# - admins (1 record)
# - categories (3 records)
# - subcategories (6 records)
# - blogs (4 records)
```

### Admin Panel Check
1. Go to http://localhost:3000/admin/login
2. Login with admin@gmail.com / Admin@123
3. Should see dashboard with statistics
4. Try creating a new blog post

---

## 📦 Package Information

### Frontend Packages

**Core:**
- next@^15.0.0 - React framework
- react@^19.0.0 - UI library
- typescript@^5.3.3 - Type safety

**Styling:**
- tailwindcss@^3.4.1 - Utility-first CSS
- @tailwindcss/typography@^0.5.10 - Prose styling

**State & API:**
- zustand@^4.5.0 - State management
- axios@^1.6.7 - HTTP client

**UI Components:**
- lucide-react@^0.344.0 - Icons
- react-hot-toast@^2.4.1 - Notifications
- react-markdown@^9.0.1 - Markdown rendering

**Utilities:**
- date-fns@^3.3.1 - Date formatting
- clsx@^2.1.0 - Class names utility
- tailwind-merge@^2.2.1 - Tailwind merger

### Backend Packages

**Core:**
- @nestjs/core@^10.3.0 - Framework
- @nestjs/common@^10.3.0 - Common utilities
- @nestjs/platform-express@^10.3.0 - Express adapter

**Authentication:**
- @nestjs/jwt@^10.2.0 - JWT tokens
- @nestjs/passport@^10.0.3 - Auth strategies
- passport-jwt@^4.0.1 - JWT strategy
- bcryptjs@^2.4.3 - Password hashing

**Database:**
- @prisma/client@^5.19.0 - Prisma ORM client
- prisma@^5.19.0 - Prisma CLI (dev)

**Validation:**
- class-validator@^0.14.1 - DTO validation
- class-transformer@^0.5.1 - Object transformation

**Utilities:**
- slugify@^1.6.6 - URL slug generation

---

## 🐛 Common Installation Issues

### Issue 1: pnpm not found

**Error:** `pnpm: command not found`

**Solution:**
```bash
npm install -g pnpm
```

### Issue 2: PostgreSQL connection error

**Error:** `Can't reach database server`

**Solutions:**
1. Check PostgreSQL is running
2. Verify connection string in `.env`
3. Check PostgreSQL port (default: 5432)
4. Verify database exists: `psql -l`

### Issue 3: Port already in use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Kill process on port 3000
npx kill-port 3000

# Or change the port
pnpm --filter frontend dev -- -p 3001
```

### Issue 4: Prisma client not generated

**Error:** `Cannot find module '@prisma/client'`

**Solution:**
```bash
pnpm run prisma:generate
```

### Issue 5: Migration errors

**Error:** `Migration failed`

**Solution:**
```bash
# Reset database (WARNING: deletes all data)
cd apps/backend
pnpm prisma migrate reset

# Then re-seed
cd ../..
pnpm run db:seed
```

### Issue 6: Module not found errors

**Error:** `Cannot find module 'xxx'`

**Solution:**
```bash
# Clean install
rm -rf node_modules
rm -rf apps/*/node_modules
pnpm install
```

### Issue 7: TypeScript errors

**Error:** Various TypeScript errors

**Solution:**
```bash
# Ensure all packages are installed
pnpm install

# Check tsconfig.json exists
# Restart your IDE/editor
```

---

## 🔧 Post-Installation Setup

### 1. Customize Admin Credentials

After seeding, you can change the admin password:

```bash
# Open Prisma Studio
pnpm run prisma:studio

# Navigate to admins table
# Edit the admin record (password must be bcrypt hashed)
```

Or update the seed file and re-seed.

### 2. Configure Database Connection

Update `apps/backend/.env` with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

Examples:
```env
# Local default
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"

# Custom user
DATABASE_URL="postgresql://myuser:mypass@localhost:5432/techblog?schema=public"

# Remote database
DATABASE_URL="postgresql://user:pass@db.example.com:5432/techblog?schema=public&sslmode=require"
```

### 3. Environment Variables Explained

**Backend (.env):**
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for signing JWT tokens (change in production!)
- `JWT_EXPIRES_IN` - Token expiration time
- `PORT` - Backend server port
- `FRONTEND_URL` - Frontend URL for CORS
- `NODE_ENV` - Environment (development/production)

**Frontend (.env.local):**
- `NEXT_PUBLIC_API_URL` - Backend API endpoint

---

## 🔄 Updating Dependencies

```bash
# Check for updates
pnpm outdated

# Update all dependencies
pnpm update -r

# Update specific package
pnpm --filter frontend update next

# Update backend package
pnpm --filter backend update @nestjs/core
```

---

## 📊 Installation Summary

After successful installation, you should have:

✅ All npm packages installed
✅ PostgreSQL database created
✅ Environment files configured
✅ Prisma client generated
✅ Database tables created
✅ Sample data seeded
✅ Frontend running on port 3000
✅ Backend running on port 4000
✅ Admin user ready to login

---

## 🎯 Next Steps

1. ✍️ Login to admin panel
2. 📝 Create your first blog post
3. 🎨 Customize the design
4. 📁 Add more categories
5. 🚀 Deploy to production

---

## 💡 Helpful Commands

```bash
# View all available commands
pnpm run

# Backend only
pnpm --filter backend <command>

# Frontend only
pnpm --filter frontend <command>

# View package.json scripts
cat package.json | grep -A 20 "scripts"
```

---

## 📞 Getting Help

If you encounter issues:

1. Check this guide's troubleshooting section
2. Read SETUP.md for detailed setup help
3. Review error messages carefully
4. Check QUICK_REFERENCE.md for common commands
5. Open an issue on GitHub with:
   - Error message
   - Steps to reproduce
   - System information (OS, Node version, etc.)

---

**Installation complete! 🎉**

Your TechBlog is ready to use. Happy coding!

