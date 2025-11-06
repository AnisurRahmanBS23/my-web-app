# T-Shirt Shop - E-Commerce Platform

A full-stack e-commerce web application built with Next.js 14, TypeScript, Prisma, and PostgreSQL. This platform supports selling t-shirts for men and women with full-sleeves and half-sleeves options.

## Features

- **User Authentication**: Sign up, login with role-based access (USER, ADMIN)
- **Product Management**: Browse products by category (Men/Women) and sleeve type (Full/Half)
- **Shopping Cart**: Add products to cart, update quantities, and proceed to checkout
- **Order Management**: Users can view their order history, admins can manage all orders
- **Admin Dashboard**: Complete admin panel for managing products, orders, and inventory
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Payment Integration**: Ready for SSLCOMMERZ payment gateway integration (Bangladesh)

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Payment**: SSLCOMMERZ (integration ready)

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+
- PostgreSQL database
- npm or yarn

## Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Setup environment variables**:

Create a `.env` file in the root directory (copy from `.env.example`):

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/tshirt_shop"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# SSLCOMMERZ (optional for now)
SSLCOMMERZ_STORE_ID="your-store-id"
SSLCOMMERZ_STORE_PASSWORD="your-store-password"
SSLCOMMERZ_IS_SANDBOX="true"
SSLCOMMERZ_API_URL="https://sandbox.sslcommerz.com"
```

To generate a secure NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

3. **Setup the database**:

Push the Prisma schema to your database:
```bash
npm run db:push
```

4. **Seed the database** with sample data:
```bash
npm run db:seed
```

This will create:
- Admin user: `admin@tshirtshop.com` (password: `admin123`)
- Test user: `user@test.com` (password: `user123`)
- 2 Categories: Men, Women
- 2 Sleeve Types: Full-Sleeves, Half-Sleeves
- 10 Sample products

5. **Run the development server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
C:\Web App\
├── app/                      # Next.js App Router pages
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── products/        # Product CRUD endpoints
│   │   ├── orders/          # Order endpoints
│   │   ├── categories/      # Category endpoints
│   │   └── sleeve-types/    # Sleeve type endpoints
│   ├── admin/               # Admin dashboard pages
│   ├── auth/                # Authentication pages
│   ├── cart/                # Shopping cart page
│   ├── checkout/            # Checkout page
│   ├── orders/              # User order history
│   ├── products/            # Product listing & detail pages
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── lib/                     # Utility functions
│   ├── prisma.ts           # Prisma client
│   ├── auth.ts             # NextAuth configuration
│   └── providers.tsx       # Context providers
├── prisma/                  # Prisma schema and migrations
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeder
└── types/                   # TypeScript type definitions
```

## Database Schema

### Models:
- **User**: User accounts with roles (USER, ADMIN)
- **Category**: Product categories (Men, Women)
- **SleeveType**: Sleeve types (Full, Half)
- **Product**: Products with pricing, stock, and images
- **Order**: Customer orders with items and status tracking

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## User Roles

### Regular User
- Browse products
- Add products to cart
- Place orders
- View order history

### Admin
- All user permissions
- Access admin dashboard
- Manage products (CRUD)
- View and update all orders
- Manage categories and sleeve types

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user
- `GET /api/auth/signout` - Logout user

### Products
- `GET /api/products` - List all products (with filters)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/[id]` - Update product (admin only)
- `DELETE /api/products/[id]` - Delete product (admin only)

### Orders
- `GET /api/orders` - List orders (user's own or all for admin)
- `POST /api/orders` - Create new order

### Categories & Sleeve Types
- `GET /api/categories` - List all categories
- `GET /api/sleeve-types` - List all sleeve types

## Payment Integration (SSLCOMMERZ)

The project is ready for SSLCOMMERZ payment gateway integration. To enable payments:

1. Sign up for a merchant account at [SSLCOMMERZ](https://sslcommerz.com/)
2. Get your Store ID and Store Password
3. Add credentials to `.env` file
4. Implement payment initiation in `/app/api/payment/` routes
5. Setup IPN callback handler for payment verification

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Database Hosting

Use one of these PostgreSQL hosting providers:
- **Supabase** (free tier available)
- **Neon** (free tier available)
- **Railway** (free tier available)
- **Heroku Postgres**

## Environment Variables for Production

Make sure to set these in your production environment:
- `DATABASE_URL` - Your production PostgreSQL connection string
- `NEXTAUTH_SECRET` - Secure random string for session encryption
- `NEXTAUTH_URL` - Your production domain URL
- `SSLCOMMERZ_STORE_ID` - Your SSLCOMMERZ store ID
- `SSLCOMMERZ_STORE_PASSWORD` - Your SSLCOMMERZ store password
- `SSLCOMMERZ_IS_SANDBOX` - Set to "false" for production

## Security Considerations

- Never commit `.env` file to version control
- Use strong passwords for database and admin accounts
- Enable HTTPS in production (Vercel provides this automatically)
- Regularly update dependencies
- Implement rate limiting for API routes
- Add CSRF protection for sensitive operations

## Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Order tracking
- [ ] Inventory alerts
- [ ] Analytics dashboard
- [ ] Coupon/discount system
- [ ] Multi-language support
- [ ] Image upload to cloud storage (Cloudinary, AWS S3)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues:
- Create an issue in the GitHub repository
- Contact: admin@tshirtshop.com

## Acknowledgments

- Next.js team for the amazing framework
- Prisma for the excellent ORM
- Tailwind CSS for the utility-first CSS framework
- SSLCOMMERZ for payment gateway support

---

**Built with ❤️ using Next.js and TypeScript**
