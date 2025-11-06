# Setup Guide - T-Shirt Shop

This guide will walk you through setting up the T-Shirt Shop project from scratch.

## Step 1: Prerequisites

Make sure you have these installed on your system:
- **Node.js** (version 18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (version 12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** (optional, for version control) - [Download](https://git-scm.com/)

To verify installations:
```bash
node --version
npm --version
psql --version
```

## Step 2: Create PostgreSQL Database

### Option A: Using PostgreSQL locally

1. Open PostgreSQL command line or pgAdmin
2. Create a new database:
```sql
CREATE DATABASE tshirt_shop;
```

3. Create a user (optional):
```sql
CREATE USER tshirt_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE tshirt_shop TO tshirt_user;
```

### Option B: Using Cloud Database (Recommended for beginners)

Use one of these free PostgreSQL hosting services:

**Supabase** (Easiest option):
1. Go to [supabase.com](https://supabase.com/)
2. Sign up for free account
3. Create a new project
4. Copy the PostgreSQL connection string from Settings > Database
5. Use this connection string in your .env file

**Neon**:
1. Go to [neon.tech](https://neon.tech/)
2. Sign up for free account
3. Create a new project
4. Copy the connection string

## Step 3: Configure Environment Variables

1. In the project root, copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` file with your actual values:
```env
# Replace with your database connection string
DATABASE_URL="postgresql://username:password@localhost:5432/tshirt_shop"

# Generate a secret key (run: openssl rand -base64 32)
NEXTAUTH_SECRET="your-generated-secret-here"

# Your local or production URL
NEXTAUTH_URL="http://localhost:3000"

# SSLCOMMERZ credentials (leave as-is for now)
SSLCOMMERZ_STORE_ID="your-store-id"
SSLCOMMERZ_STORE_PASSWORD="your-store-password"
SSLCOMMERZ_IS_SANDBOX="true"
```

### Generating NEXTAUTH_SECRET

**On Mac/Linux:**
```bash
openssl rand -base64 32
```

**On Windows (PowerShell):**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Or use an online generator: https://generate-secret.vercel.app/32

## Step 4: Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, Prisma, TypeScript, etc.

## Step 5: Setup Database Schema

Push the Prisma schema to your database:
```bash
npm run db:push
```

This command will:
- Create all database tables
- Set up relationships
- Create indexes

You should see output like:
```
✔ Generated Prisma Client
The database is now in sync with your Prisma schema.
```

## Step 6: Seed Sample Data

Populate the database with test data:
```bash
npm run db:seed
```

This will create:
- **Admin user**: `admin@tshirtshop.com` / `admin123`
- **Test user**: `user@test.com` / `user123`
- **Categories**: Men, Women
- **Sleeve types**: Full-Sleeves, Half-Sleeves
- **10 sample products**

## Step 7: Start Development Server

```bash
npm run dev
```

Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

## Step 8: Test the Application

### Test as Regular User:
1. Go to http://localhost:3000
2. Click "Sign In"
3. Use credentials: `user@test.com` / `user123`
4. Browse products, add to cart, and place an order

### Test as Admin:
1. Sign out if logged in
2. Sign in with: `admin@tshirtshop.com` / `admin123`
3. Click "Admin" in the navigation
4. Access the admin dashboard

## Common Issues and Solutions

### Issue: "Module not found: Can't resolve '@prisma/client'"
**Solution**: Run `npm install` and then `npx prisma generate`

### Issue: "Error: P1001: Can't reach database server"
**Solution**:
- Check if PostgreSQL is running
- Verify DATABASE_URL in .env file
- Test connection: `psql -U username -d tshirt_shop`

### Issue: "Invalid `prisma.user.findUnique()` invocation"
**Solution**:
- Run `npm run db:push` to sync database
- Run `npm run db:seed` to create initial data

### Issue: Port 3000 already in use
**Solution**:
- Stop other applications using port 3000
- Or run on different port: `npm run dev -- -p 3001`

### Issue: Images not loading
**Solution**:
- The seed data uses placeholder images
- For real images, you'll need to upload them to a cloud service (Cloudinary, AWS S3)
- Update the image URLs in your products

## Development Workflow

### Adding New Products
1. Sign in as admin
2. Go to Admin Dashboard
3. Use Prisma Studio for now: `npm run db:studio`
4. Or create admin product management pages

### Viewing Database
```bash
npm run db:studio
```
This opens Prisma Studio in your browser to view and edit database records.

### Making Schema Changes
1. Edit `prisma/schema.prisma`
2. Run `npm run db:push`
3. Restart dev server

## Next Steps

### 1. Customize the Design
- Edit colors in `tailwind.config.ts`
- Modify components in `components/` folder
- Update homepage in `app/page.tsx`

### 2. Add Product Images
- Set up Cloudinary or AWS S3
- Install image upload library
- Create image upload component in admin

### 3. Complete Admin Features
- Create product management pages
- Add category management
- Build analytics dashboard

### 4. Integrate Payment Gateway
1. Sign up for SSLCOMMERZ merchant account
2. Get Store ID and Password
3. Add to .env file
4. Implement payment API routes

### 5. Deploy to Production
- See README.md for deployment instructions
- Use Vercel for frontend hosting
- Use Supabase/Neon for database

## Useful Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Database
npm run db:push          # Sync schema to database
npm run db:seed          # Seed sample data
npm run db:studio        # Open database GUI

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript errors
```

## Getting Help

If you encounter any issues:
1. Check this guide's "Common Issues" section
2. Review the main README.md
3. Check Prisma documentation: https://www.prisma.io/docs
4. Check Next.js documentation: https://nextjs.org/docs

## Project Structure Overview

```
├── app/                    # Next.js pages and routes
│   ├── api/               # Backend API endpoints
│   ├── admin/             # Admin dashboard
│   ├── auth/              # Login/signup pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── orders/            # Order history
│   └── products/          # Product listing
├── components/            # Reusable UI components
├── lib/                   # Utility functions
├── prisma/               # Database schema & seed
└── public/               # Static files

```

## Success Checklist

- [ ] Node.js and PostgreSQL installed
- [ ] Database created and connected
- [ ] .env file configured with all variables
- [ ] Dependencies installed (`npm install`)
- [ ] Database schema created (`npm run db:push`)
- [ ] Sample data seeded (`npm run db:seed`)
- [ ] Development server running (`npm run dev`)
- [ ] Can access homepage at http://localhost:3000
- [ ] Can sign in with test credentials
- [ ] Can browse and view products
- [ ] Can add products to cart
- [ ] Admin dashboard accessible

If all items are checked, you're ready to start developing!

---

**Happy Coding! 🚀**
