# 🚀 Deployment Guide

This guide covers deploying your TechBlog application to production.

## Overview

We'll cover deployment for:
- **Frontend:** Vercel (recommended for Next.js)
- **Backend:** Railway, Render, or DigitalOcean
- **Database:** Managed PostgreSQL

## Prerequisites

- Git repository (GitHub, GitLab, or Bitbucket)
- Accounts on deployment platforms
- Production PostgreSQL database

---

## 🎯 Frontend Deployment (Vercel)

Vercel is the easiest way to deploy Next.js applications.

### Step 1: Prepare for Deployment

```bash
# Ensure your frontend builds successfully
cd apps/frontend
pnpm run build
```

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd apps/frontend
vercel
```

**Option B: Using Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Connect your Git repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `apps/frontend`
   - **Build Command:** `cd ../.. && pnpm install && pnpm --filter frontend build`
   - **Output Directory:** `.next`
5. Click "Deploy"

### Step 3: Set Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

### Step 4: Configure Build Settings

**vercel.json** (optional, create in `apps/frontend/`):

```json
{
  "buildCommand": "cd ../.. && pnpm install && pnpm --filter frontend build",
  "outputDirectory": ".next",
  "framework": "nextjs"
}
```

---

## 🔧 Backend Deployment

### Option 1: Railway

Railway offers easy PostgreSQL + Node.js deployment.

#### Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Choose "Deploy from GitHub repo"
4. Select your repository

#### Step 2: Add PostgreSQL Database

1. Click "New" → "Database" → "PostgreSQL"
2. Railway will provision a database
3. Copy the connection string

#### Step 3: Configure Backend Service

1. Add new service for backend
2. Set **Root Directory:** `apps/backend`
3. Set **Build Command:** `cd ../.. && pnpm install && pnpm --filter backend build`
4. Set **Start Command:** `cd apps/backend && pnpm run start:prod`

#### Step 4: Set Environment Variables

```
DATABASE_URL=<your-railway-postgres-url>
JWT_SECRET=<generate-a-strong-secret>
JWT_EXPIRES_IN=7d
PORT=4000
FRONTEND_URL=https://your-frontend-url.vercel.app
NODE_ENV=production
```

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### Step 5: Deploy

1. Push to your Git repository
2. Railway will automatically deploy
3. Note the public URL

### Option 2: Render

#### Step 1: Create Web Service

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your repository

#### Step 2: Configure Service

- **Name:** techblog-api
- **Root Directory:** `apps/backend`
- **Environment:** Node
- **Build Command:** `cd ../.. && pnpm install && pnpm --filter backend build && cd apps/backend && pnpm run prisma:generate`
- **Start Command:** `cd apps/backend && pnpm run start:prod`

#### Step 3: Add PostgreSQL

1. Create new PostgreSQL database in Render
2. Copy connection string

#### Step 4: Set Environment Variables

Same as Railway configuration above.

### Option 3: DigitalOcean App Platform

#### Step 1: Create App

1. Go to [DigitalOcean](https://www.digitalocean.com)
2. Create new App
3. Connect GitHub repository

#### Step 2: Configure Components

**Backend Component:**
```yaml
name: backend
source_dir: /apps/backend
build_command: cd ../.. && pnpm install && pnpm --filter backend build
run_command: cd apps/backend && pnpm run start:prod
```

**Database Component:**
- Add PostgreSQL database (Dev or Managed)

#### Step 3: Environment Variables

Add the same variables as above.

---

## 🗄️ Database Setup

### Managed PostgreSQL Providers

**Recommended Options:**
1. **Supabase** (free tier available)
2. **Neon** (serverless, free tier)
3. **Railway** (included in deployment)
4. **Render** (included in deployment)
5. **DigitalOcean Managed DB**

### After Database Creation

1. Get connection string
2. Run migrations:

```bash
# Set DATABASE_URL
export DATABASE_URL="your-production-database-url"

# Run migrations
cd apps/backend
pnpm run prisma:migrate

# Seed initial data (admin user, categories)
pnpm run db:seed
```

**Alternative: Use Railway/Render Dashboard**

Most platforms allow running one-time scripts:
```bash
pnpm run prisma:migrate && pnpm run db:seed
```

---

## 🔐 Security Checklist

Before going to production:

### Backend
- [ ] Change JWT_SECRET to a strong random string
- [ ] Enable CORS only for your frontend domain
- [ ] Use HTTPS for all endpoints
- [ ] Enable rate limiting
- [ ] Set up error logging (Sentry)
- [ ] Use environment variables for all secrets
- [ ] Enable PostgreSQL SSL mode
- [ ] Set NODE_ENV=production

### Frontend
- [ ] Remove console.logs
- [ ] Enable CSP (Content Security Policy)
- [ ] Use HTTPS
- [ ] Set up error tracking
- [ ] Enable analytics (optional)

### Database
- [ ] Use SSL connections
- [ ] Regular backups
- [ ] Restrict IP access if possible
- [ ] Strong database password

---

## 🚀 Deployment Workflow

### Automated Deployment (Recommended)

**Setup CI/CD with GitHub Actions:**

`.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 9
      - uses: actions/setup-node@v3
        with:
          node-version: 20
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Build backend
        run: pnpm --filter backend build
      
      # Add deployment steps for your platform
  
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      # Vercel automatically deploys from GitHub
      # Or add manual deployment steps
```

### Manual Deployment

1. **Test locally:**
   ```bash
   pnpm run build
   ```

2. **Commit and push:**
   ```bash
   git add .
   git commit -m "Deploy to production"
   git push origin main
   ```

3. **Verify deployment:**
   - Check build logs
   - Test all functionality
   - Monitor error logs

---

## 🔍 Post-Deployment Verification

### Frontend Checklist
- [ ] Homepage loads correctly
- [ ] Blog pages render properly
- [ ] Images load (check CDN/URLs)
- [ ] Navigation works
- [ ] Admin login works
- [ ] API calls succeed

### Backend Checklist
- [ ] API endpoints respond
- [ ] Authentication works
- [ ] Database queries execute
- [ ] Error handling works
- [ ] CORS configured correctly

### Test Key Flows
1. View blog posts
2. Login to admin
3. Create a blog post
4. Edit a blog post
5. Delete a blog post
6. Create categories
7. Browse by category

---

## 📊 Monitoring

### Recommended Tools

**Frontend:**
- Vercel Analytics
- Google Analytics
- Sentry (errors)

**Backend:**
- Railway/Render logs
- Sentry (errors)
- LogRocket (session replay)

**Database:**
- Provider's monitoring dashboard
- Set up alerts for high usage

---

## 🔄 Updates and Maintenance

### Update Process

1. **Test locally:**
   ```bash
   pnpm install
   pnpm run dev
   # Test changes
   ```

2. **Create feature branch:**
   ```bash
   git checkout -b feature/new-feature
   ```

3. **Deploy to staging (optional):**
   - Create staging environment
   - Test thoroughly

4. **Deploy to production:**
   ```bash
   git checkout main
   git merge feature/new-feature
   git push origin main
   ```

### Database Migrations

**For schema changes:**

1. **Create migration:**
   ```bash
   cd apps/backend
   pnpm prisma migrate dev --name add_new_field
   ```

2. **Test migration:**
   - Test on development database
   - Check for data loss

3. **Deploy migration:**
   ```bash
   # On production server or via platform CLI
   pnpm run prisma:migrate
   ```

---

## 🐛 Troubleshooting Production Issues

### Frontend Not Loading
- Check environment variables
- Verify API_URL is correct
- Check browser console for errors
- Verify Vercel build succeeded

### Backend Errors
- Check server logs
- Verify DATABASE_URL
- Check CORS settings
- Verify all environment variables set

### Database Connection Issues
- Verify SSL mode
- Check IP whitelist
- Confirm connection string
- Test with `psql` or pgAdmin

### 502/503 Errors
- Check backend is running
- Verify port configuration
- Check platform resource limits
- Review error logs

---

## 💰 Cost Estimation

### Free Tier Options

**Frontend (Vercel):**
- Free for hobby projects
- Unlimited bandwidth
- Automatic HTTPS

**Backend:**
- Railway: $5/month (with $5 free credit)
- Render: Free tier available
- DigitalOcean: $5/month minimum

**Database:**
- Supabase: Free tier (500MB)
- Neon: Free tier (generous limits)
- Railway/Render: Included in backend

**Total: $0-10/month** for small projects

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)
- [Prisma Deployment Guide](https://www.prisma.io/docs/guides/deployment)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

## 🎉 Congratulations!

Your TechBlog is now live! 🚀

**Next Steps:**
1. Add your own content
2. Customize the design
3. Set up monitoring
4. Configure backups
5. Share with the world!

**Questions?** Open an issue on GitHub or check the troubleshooting section.

Happy Deploying! 🎉

