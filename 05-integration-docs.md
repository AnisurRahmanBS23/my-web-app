# Integrations

## SSLCOMMERZ Payment Gateway  
- Official docs: https://developer.sslcommerz.com/docs.html :contentReference[oaicite:5]{index=5}  
- Integration steps:  
  1. Create merchant account, get store_id, store_password.  
  2. In backend route, build request to SSLCOMMERZ API: include amount, currency (BDT), order_id, customer details.  
  3. Receive redirect URL or embed checkout.  
  4. Setup IPN (Instant Payment Notification) callback to update order status.  
- Keep secrets (store ID/password) in environment variables.

## Authentication  
- Choose NextAuth.js or Clerk.  
- Protect admin routes: check `session.user.role === 'ADMIN'`.

## Database & ORM  
- Use Prisma or Mongoose (depending DB).  
- Use migrations, indexing on Product.categoryId and Product.sleeveTypeId for filtering performance.

## Deployment  
- Use environment variables for production: database URL, SSLCOMMERZ secrets, NEXTAUTH_SECRET, etc.  
