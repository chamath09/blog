const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up environment files...\n');

// Backend .env
const backendEnv = `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/techblog?schema=public"
JWT_SECRET="techblog-super-secret-jwt-key-change-in-production-2025"
JWT_EXPIRES_IN="7d"
PORT=4000
FRONTEND_URL="http://localhost:3000"
NODE_ENV="development"`;

// Frontend .env.local
const frontendEnv = `NEXT_PUBLIC_API_URL=http://localhost:4000/api`;

try {
  // Create backend .env
  fs.writeFileSync(path.join(__dirname, 'apps', 'backend', '.env'), backendEnv);
  console.log('✅ Created apps/backend/.env');

  // Create frontend .env.local
  fs.writeFileSync(path.join(__dirname, 'apps', 'frontend', '.env.local'), frontendEnv);
  console.log('✅ Created apps/frontend/.env.local');

  console.log('\n🎉 Environment files created successfully!');
  console.log('\n📝 Note: Update DATABASE_URL with your PostgreSQL credentials if needed.');
} catch (error) {
  console.error('❌ Error creating environment files:', error.message);
  process.exit(1);
}

