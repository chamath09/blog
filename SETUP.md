# 🚀 Quick Setup Guide

This guide will help you set up and run the TechBlog project in less than 5 minutes.

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Node.js version (should be 20.x or higher)
node --version

# Check pnpm version (should be 9.x or higher)
pnpm --version

# Check PostgreSQL (should be running)
psql --version
```

If you don't have pnpm:
```bash
npm install -g pnpm
```

## Step-by-Step Setup

### 1️⃣ Install Dependencies

```bash
pnpm install
```

This will install all dependencies for both frontend and backend.

### 2️⃣ Set Up PostgreSQL

Create a new database:

```bash
# Option 1: Using createdb command
createdb techblog

# Option 2: Using psql
psql -U postgres
CREATE DATABASE techblog;
\q
```

### 3️⃣ Configure Backend Environment

Copy the example file and edit it:

```bash
# Copy the example
cp apps/backend/.env.example apps/backend/.env

# Edit the file (use your favorite editor)
# Update PostgreSQL credentials if needed
```

**Default Backend .env:**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

### 4️⃣ Configure Frontend Environment

Create the frontend environment file:

```bash
# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > apps/frontend/.env.local
```

### 5️⃣ Set Up Database

Run these commands to set up your database:

```bash
# Generate Prisma Client
pnpm run prisma:generate

# Run migrations to create tables
pnpm run prisma:migrate

# Seed database with sample data
pnpm run db:seed
```

The seed script will create:
- ✅ Admin user (admin@gmail.com / Admin@123)
- ✅ 3 categories (Web Development, Mobile Development, AI)
- ✅ 6 subcategories (React, Next.js, Node.js, React Native, Flutter, Machine Learning)
- ✅ 4 sample blog posts

### 6️⃣ Start the Application

```bash
# Start both frontend and backend
pnpm run dev
```

The application will be available at:
- 🌐 Frontend: http://localhost:3000
- 🔧 Backend API: http://localhost:4000/api
- 🔐 Admin Panel: http://localhost:3000/admin/login

## 🎉 You're Ready!

### Try These Actions:

1. **Visit the Homepage**
   - Go to http://localhost:3000
   - Browse featured blogs and categories

2. **Log into Admin Panel**
   - Go to http://localhost:3000/admin/login
   - Email: `admin@gmail.com`
   - Password: `Admin@123`

3. **Create a Blog Post**
   - In admin panel, click "Create New Blog"
   - Fill in the details (Markdown supported!)
   - Publish it and view on the homepage

4. **Explore the API**
   - Visit http://localhost:4000/api/blogs
   - Try other endpoints listed in README.md

## 🔍 Verify Everything Works

Run these checks:

```bash
# Check backend is running
curl http://localhost:4000/api/blogs

# Check frontend is running
curl http://localhost:3000

# Check database connection
cd apps/backend
pnpm run prisma:studio
# This opens Prisma Studio at http://localhost:5555
```

## ⚡ Quick Commands

```bash
# View logs
pnpm run dev              # See both frontend and backend logs

# Open Prisma Studio (Database GUI)
pnpm run prisma:studio    # Opens at http://localhost:5555

# Reset database (WARNING: Deletes all data)
cd apps/backend
pnpm prisma migrate reset
cd ../..
pnpm run db:seed
```

## 🐛 Common Issues

### Issue: Port 3000 or 4000 already in use

**Solution:**
```bash
# Find and kill the process
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

Or change the port:
- Backend: Edit `PORT` in `apps/backend/.env`
- Frontend: Run `pnpm --filter frontend dev -- -p 3001`

### Issue: Database connection error

**Solution:**
1. Check PostgreSQL is running
2. Verify DATABASE_URL in `apps/backend/.env`
3. Ensure database exists: `psql -U postgres -l`

### Issue: Prisma errors

**Solution:**
```bash
# Regenerate Prisma Client
pnpm run prisma:generate

# Reset and recreate database
cd apps/backend
pnpm prisma migrate reset
cd ../..
pnpm run db:seed
```

### Issue: Module not found errors

**Solution:**
```bash
# Clean install
rm -rf node_modules apps/*/node_modules
pnpm install
```

## 🎓 Next Steps

1. **Read the full README.md** for detailed documentation
2. **Customize the design** by editing Tailwind config
3. **Add your content** through the admin panel
4. **Explore the code** to understand the architecture
5. **Deploy to production** following the deployment guide in README.md

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 💡 Pro Tips

1. Use `pnpm run prisma:studio` to visualize and edit your database
2. Check `apps/backend/src` to understand the API structure
3. Check `apps/frontend/src/app` to see all pages
4. Use the seed script to reset demo data anytime
5. Enable auto-format on save in your editor for better DX

---

**Need Help?** Open an issue on GitHub or check the troubleshooting section in README.md

Happy Coding! 🎉

