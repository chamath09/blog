# ⚡ Quick Reference Guide

Your go-to cheat sheet for the TechBlog project.

---

## 🚀 One-Command Setup

```bash
# Complete setup in one go
pnpm install && \
createdb techblog && \
cp apps/backend/.env.example apps/backend/.env && \
echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > apps/frontend/.env.local && \
pnpm run prisma:generate && \
pnpm run prisma:migrate && \
pnpm run db:seed && \
pnpm run dev
```

---

## 🎯 Essential Commands

### Development
```bash
pnpm run dev                  # Start frontend + backend
pnpm run dev:frontend         # Frontend only
pnpm run dev:backend          # Backend only
```

### Database
```bash
pnpm run prisma:generate      # Generate Prisma client
pnpm run prisma:migrate       # Run migrations
pnpm run prisma:studio        # Open database GUI
pnpm run db:seed              # Seed with sample data
```

### Build & Production
```bash
pnpm run build                # Build both apps
pnpm run build:frontend       # Build frontend
pnpm run build:backend        # Build backend
```

---

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000/api |
| Admin Login | http://localhost:3000/admin/login |
| Prisma Studio | http://localhost:5555 |

---

## 🔐 Default Credentials

```
Email: admin@gmail.com
Password: Admin@123
```

---

## 📁 Important Files

### Configuration
```
Root:
├── pnpm-workspace.yaml       # Workspace config
└── package.json              # Root scripts

Backend:
├── apps/backend/.env         # Backend environment
├── apps/backend/prisma/schema.prisma   # Database schema
└── apps/backend/src/main.ts  # Entry point

Frontend:
├── apps/frontend/.env.local  # Frontend environment
├── apps/frontend/src/app/layout.tsx    # Root layout
└── apps/frontend/tailwind.config.ts    # Styling config
```

---

## 🛠️ Common Tasks

### Create New Blog
```
1. Login: http://localhost:3000/admin/login
2. Dashboard → Create New Blog
3. Fill form, select category
4. Toggle "Publish" → Create Blog
```

### Add Category
```
1. Admin Panel → Categories
2. Add Category button
3. Fill name, description
4. Add subcategories (optional)
5. Create Category
```

### View Logs
```bash
# Backend logs (in terminal running backend)
# Frontend logs (in terminal running frontend)

# Or start separately to see clearly:
pnpm run dev:backend   # Terminal 1
pnpm run dev:frontend  # Terminal 2
```

### Reset Database
```bash
cd apps/backend
pnpm prisma migrate reset
cd ../..
pnpm run db:seed
```

---

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

---

## 🔗 API Endpoints Quick Reference

### Public Endpoints
```
GET    /api/blogs                    # All blogs
GET    /api/blogs/:slug              # Single blog
GET    /api/categories               # All categories
GET    /api/categories/:slug         # Single category
GET    /api/subcategories            # All subcategories
```

### Protected Endpoints (Require JWT)
```
POST   /api/auth/login               # Login
GET    /api/auth/profile             # Get profile

POST   /api/blogs                    # Create blog
PATCH  /api/blogs/:id                # Update blog
DELETE /api/blogs/:id                # Delete blog

POST   /api/categories               # Create category
PATCH  /api/categories/:id           # Update category
DELETE /api/categories/:id           # Delete category
```

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `apps/frontend/tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#YOUR_COLOR',
    600: '#YOUR_COLOR',
  },
}
```

### Change Logo/Title
Edit `apps/frontend/src/components/Navbar.tsx`:
```tsx
<Link href="/">YourBlogName</Link>
```

### Change Homepage Hero
Edit `apps/frontend/src/components/Hero.tsx`

### Change Admin Credentials
After seeding, update in database or re-run seed with new values

---

## 🐛 Troubleshooting Quick Fixes

### Port in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 4000
npx kill-port 4000
```

### Database Issues
```bash
# Check PostgreSQL running
pg_isready

# Recreate database
dropdb techblog
createdb techblog
pnpm run prisma:migrate
pnpm run db:seed
```

### Module Not Found
```bash
# Clean install
rm -rf node_modules apps/*/node_modules
pnpm install
```

### Prisma Errors
```bash
# Regenerate client
pnpm run prisma:generate

# Reset migrations
cd apps/backend
pnpm prisma migrate reset
```

---

## 📦 Package Management

```bash
# Add dependency to frontend
pnpm --filter frontend add package-name

# Add dependency to backend
pnpm --filter backend add package-name

# Add dev dependency
pnpm --filter frontend add -D package-name

# Update all dependencies
pnpm update -r

# Remove dependency
pnpm --filter frontend remove package-name
```

---

## 🔍 Useful Queries

### Check Database Content
```bash
pnpm run prisma:studio
# Opens GUI at http://localhost:5555
```

### Test API with curl
```bash
# Get all blogs
curl http://localhost:4000/api/blogs

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"Admin@123"}'

# Create blog (with token)
curl -X POST http://localhost:4000/api/blogs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Blog","content":"Content here","categoryId":"CATEGORY_ID"}'
```

---

## 📊 Project Structure Quick Map

```
tech-blog/
├── apps/
│   ├── backend/src/          # NestJS API
│   │   ├── auth/             # Authentication
│   │   ├── blog/             # Blog CRUD
│   │   ├── category/         # Categories
│   │   └── subcategory/      # Subcategories
│   │
│   └── frontend/src/         # Next.js App
│       ├── app/              # Pages (App Router)
│       ├── components/       # React components
│       ├── lib/              # Utilities & API
│       └── store/            # State management
│
├── README.md                 # Main docs
├── SETUP.md                  # Setup guide
└── DEPLOYMENT.md             # Deploy guide
```

---

## 🎯 Git Workflow

```bash
# Start new feature
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "feat: add my feature"

# Push to remote
git push origin feature/my-feature

# Merge to main
git checkout main
git merge feature/my-feature
git push origin main
```

---

## 📱 Testing Checklist

### Before Deployment
- [ ] `pnpm run build` succeeds
- [ ] All pages load
- [ ] Admin login works
- [ ] Can create/edit/delete blogs
- [ ] Images load correctly
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Environment variables set

---

## 💡 Pro Tips

1. **Use Prisma Studio** for quick database edits
2. **Check browser console** for frontend errors
3. **Check terminal logs** for backend errors
4. **Test API with curl** before frontend integration
5. **Use git branches** for new features
6. **Backup database** before major changes
7. **Keep .env files** out of git
8. **Read error messages** carefully
9. **Use TypeScript types** to avoid bugs
10. **Test on mobile** before deploying

---

## 🆘 Get Help

1. Check this file first
2. Read SETUP.md for detailed setup
3. Check README.md for full documentation
4. Read error messages carefully
5. Check GitHub issues
6. Open new issue with details

---

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [NestJS Docs](https://docs.nestjs.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

**Save this file for quick reference! 📌**

Everything you need in one place. Happy coding! 🚀

