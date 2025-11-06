# Claude Development Notes

This file documents the development process, architecture decisions, and guidance for future development of the T-Shirt Shop project.

## Project Overview

**Built**: November 2025
**Stack**: Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth.js, Tailwind CSS
**Purpose**: Full-stack e-commerce platform for selling t-shirts

## What Has Been Built

### ✅ Completed Features

#### 1. Authentication System (M1)
- NextAuth.js integration with credentials provider
- User signup/login pages with form validation
- Role-based access control (USER, ADMIN)
- Protected routes and API endpoints
- Session management
- Files:
  - `lib/auth.ts` - NextAuth configuration
  - `app/api/auth/[...nextauth]/route.ts` - Auth API route
  - `app/api/auth/signup/route.ts` - Signup endpoint
  - `app/auth/signin/page.tsx` - Login page
  - `app/auth/signup/page.tsx` - Signup page

#### 2. Database Schema (M0, M2, M3)
- Complete Prisma schema with all models:
  - User (with role enum)
  - Category (Men/Women)
  - SleeveType (Full/Half)
  - Product (with relations)
  - Order (with status tracking)
- Indexes for performance
- Seed script with sample data
- Files:
  - `prisma/schema.prisma` - Database schema
  - `prisma/seed.ts` - Sample data seeder
  - `lib/prisma.ts` - Prisma client singleton

#### 3. Product System (M2)
- Product listing page with filters
- Product detail page with image carousel
- Category and sleeve type filtering
- Search functionality
- Product API routes (CRUD)
- ProductCard component for reusable display
- Files:
  - `app/products/page.tsx` - Product listing
  - `app/products/[slug]/page.tsx` - Product detail
  - `app/api/products/route.ts` - Products API
  - `app/api/products/[id]/route.ts` - Single product API
  - `components/ProductCard.tsx` - Product card component

#### 4. Shopping Cart (M3)
- LocalStorage-based cart system
- Add/remove products
- Quantity management
- Cart total calculation
- Persistent across page reloads
- Files:
  - `app/cart/page.tsx` - Shopping cart page

#### 5. Checkout & Orders (M3, M5)
- Checkout form with customer details
- Order creation API
- Order history page for users
- Order management for admin
- Order status tracking
- Files:
  - `app/checkout/page.tsx` - Checkout page
  - `app/orders/page.tsx` - Order history
  - `app/api/orders/route.ts` - Orders API

#### 6. Admin Dashboard (M5)
- Admin-only access protection
- Dashboard overview
- Links to management pages
- Files:
  - `app/admin/page.tsx` - Admin dashboard

#### 7. UI Components (M6)
- Responsive Navbar with auth state
- Footer with links
- Hero section on homepage
- Category cards
- Mobile-responsive design
- Tailwind CSS styling
- Files:
  - `components/Navbar.tsx` - Navigation component
  - `components/Footer.tsx` - Footer component
  - `app/page.tsx` - Homepage
  - `app/layout.tsx` - Root layout

#### 8. Documentation (M7)
- Comprehensive README
- Detailed setup guide
- Environment variable documentation
- API documentation
- Files:
  - `README.md` - Main documentation
  - `SETUP_GUIDE.md` - Step-by-step setup
  - `.env.example` - Environment template

## What Still Needs to Be Built

### 🔄 Incomplete/Future Features

#### 1. Payment Integration (M4)
- **Status**: Structure ready, implementation needed
- **What to do**:
  1. Sign up for SSLCOMMERZ merchant account
  2. Create `app/api/payment/initiate/route.ts` for payment initialization
  3. Create `app/api/payment/callback/route.ts` for IPN handler
  4. Update checkout flow to redirect to SSLCOMMERZ
  5. Handle payment success/failure
- **Files to create**:
  - `app/api/payment/initiate/route.ts`
  - `app/api/payment/callback/route.ts`
  - `lib/sslcommerz.ts` (helper functions)

#### 2. Admin Product Management (M2, M5)
- **Status**: API routes exist, UI pages needed
- **What to do**:
  1. Create product listing page for admin
  2. Add product creation form
  3. Add product edit form
  4. Add product deletion confirmation
  5. Implement image upload (Cloudinary/AWS S3)
- **Files to create**:
  - `app/admin/products/page.tsx` - Product list
  - `app/admin/products/new/page.tsx` - Create product
  - `app/admin/products/[id]/edit/page.tsx` - Edit product
  - `components/admin/ProductForm.tsx` - Reusable form

#### 3. Admin Order Management (M5)
- **Status**: API exists, full UI needed
- **What to do**:
  1. Create admin orders listing page
  2. Add order status update functionality
  3. Add order detail view
  4. Add filtering by status
- **Files to create**:
  - `app/admin/orders/page.tsx` - Orders list
  - `app/admin/orders/[id]/page.tsx` - Order detail
  - `app/api/orders/[id]/route.ts` - Update order status

#### 4. Category/Sleeve Type Management
- **Status**: API exists, admin UI needed
- **What to do**:
  1. Create category management page
  2. Create sleeve type management page
  3. Add CRUD operations in UI
- **Files to create**:
  - `app/admin/categories/page.tsx`
  - `app/api/categories/[id]/route.ts`
  - `app/api/sleeve-types/[id]/route.ts`

#### 5. Image Upload System
- **Status**: Not started
- **What to do**:
  1. Set up Cloudinary or AWS S3
  2. Install upload library (`next-cloudinary` or `aws-sdk`)
  3. Create image upload component
  4. Update product forms to use upload
- **Files to create**:
  - `components/ImageUpload.tsx`
  - `lib/upload.ts`

## Architecture Decisions

### Why LocalStorage for Cart?
- Simple implementation for MVP
- No database overhead
- Works without authentication
- Consider moving to database for:
  - Cross-device cart sync
  - Abandoned cart recovery
  - Analytics

### Why NextAuth.js?
- Built for Next.js
- Easy role-based access
- Extensible for OAuth providers
- Good TypeScript support

### Why Prisma?
- Type-safe database queries
- Easy migrations
- Great DX with Prisma Studio
- Auto-generated types

### Why App Router over Pages Router?
- Latest Next.js standard
- Better data fetching
- Improved layouts
- Server components by default

## Development Patterns Used

### API Route Pattern
```typescript
// Standard error handling pattern used throughout
export async function GET(req: Request) {
  try {
    // Logic here
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Error message' }, { status: 500 })
  }
}
```

### Component Pattern
```typescript
// Client components use 'use client' directive
'use client'

export default function Component() {
  // React hooks and state
}
```

### Authentication Check
```typescript
const session = await getServerSession(authOptions)
if (!session || session.user.role !== 'ADMIN') {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
```

## Known Limitations & TODOs

### Security
- [ ] Add rate limiting to API routes
- [ ] Implement CSRF protection
- [ ] Add input sanitization
- [ ] Set up CORS properly
- [ ] Implement password strength requirements
- [ ] Add 2FA option for admin

### Performance
- [ ] Add caching for product listings
- [ ] Implement image optimization
- [ ] Add lazy loading for images
- [ ] Consider Redis for sessions
- [ ] Add database query optimization

### Features
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search (Algolia/Meilisearch)
- [ ] Product variations (sizes, colors)
- [ ] Inventory management
- [ ] Email notifications (SendGrid/Resend)
- [ ] Order tracking
- [ ] Analytics dashboard
- [ ] Discount codes/coupons
- [ ] Multi-language support

### Testing
- [ ] Add unit tests (Jest)
- [ ] Add integration tests
- [ ] Add E2E tests (Playwright)
- [ ] Set up CI/CD pipeline

## Important Notes for Future Development

### Adding New Models
1. Update `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name description`
3. Update seed script if needed
4. Generate Prisma client: `npx prisma generate`

### Creating New API Routes
1. Follow REST conventions
2. Add authentication checks
3. Use Zod for validation
4. Include error handling
5. Test with different user roles

### Adding Admin Pages
1. Check for ADMIN role in useEffect
2. Redirect non-admin users
3. Show loading state
4. Follow existing admin UI patterns

### Environment Variables
Never commit these to Git:
- Database credentials
- API keys
- Secrets
Always add to `.env.example` with dummy values

## Deployment Checklist

- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Run database migrations
- [ ] Seed production data
- [ ] Set up domain and SSL
- [ ] Configure SSLCOMMERZ for production
- [ ] Set up monitoring (Sentry)
- [ ] Configure logging
- [ ] Set up backups
- [ ] Test payment flow end-to-end
- [ ] Test email notifications
- [ ] Performance testing
- [ ] Security audit

## Recommended Next Steps

### Phase 1: Core Admin Features (1-2 weeks)
1. Complete admin product management UI
2. Complete admin order management UI
3. Add image upload functionality
4. Test thoroughly

### Phase 2: Payment Integration (1 week)
1. Integrate SSLCOMMERZ
2. Test payment flow
3. Handle edge cases
4. Add order confirmation emails

### Phase 3: Polish & Launch (1 week)
1. Responsive design improvements
2. Loading states and error handling
3. Add analytics
4. Performance optimization
5. Deploy to production

### Phase 4: Post-Launch Enhancements
1. User reviews and ratings
2. Wishlist
3. Advanced search
4. Email marketing
5. Analytics dashboard

## Useful Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build production
npm run start                  # Start production server

# Database
npm run db:push                # Push schema changes
npm run db:seed                # Seed database
npm run db:studio              # Open Prisma Studio
npx prisma migrate dev         # Create migration
npx prisma migrate deploy      # Deploy migrations
npx prisma generate            # Generate Prisma Client

# Code Quality
npm run lint                   # Run ESLint
npm run type-check             # TypeScript check

# Testing (to be added)
npm test                       # Run tests
npm run test:e2e              # Run E2E tests
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [SSLCOMMERZ Docs](https://developer.sslcommerz.com/)

## Contact & Support

For questions about this codebase:
- Review this documentation
- Check README.md and SETUP_GUIDE.md
- Review code comments
- Check Prisma schema for data structure

---

**Last Updated**: November 2025
**Status**: MVP Complete, Ready for Production Features
**Next Milestone**: Admin Product Management UI
