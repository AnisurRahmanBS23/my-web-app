# Technical Architecture

## Folder Structure
/app or /pages
/api
auth.ts
payment.ts
callback.ts
/components
Navbar.tsx
ProductCard.tsx
/lib
prisma.ts
auth.ts
/models
User.ts
Product.ts
Order.ts

## Database Schema (Prisma sample)
```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  password  String
  role      Role     @default(USER)
  orders    Order[]
}
model Category {
  id    Int     @id @default(autoincrement())
  name  String
  products Product[]
}
model SleeveType {
  id    Int     @id @default(autoincrement())
  name  String
  products Product[]
}
model Product {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  price       Float
  images      String[]  
  category    Category @relation(fields:[categoryId], references:[id])
  categoryId  Int
  sleeveType  SleeveType @relation(fields:[sleeveTypeId], references:[id])
  sleeveTypeId Int
  createdAt   DateTime @default(now())
}
model Order {
  id         Int      @id @default(autoincrement())
  user       User     @relation(fields:[userId], references:[id])
  userId     Int
  items      Json
  total      Float
  status     OrderStatus @default(PENDING)
  createdAt  DateTime @default(now())
}
enum Role {
  USER
  ADMIN
}
enum OrderStatus {
  PENDING
  PAID
  SHIPPED
  DELIVERED
}
APIs

POST /api/auth/signup

POST /api/auth/login

GET /api/products?category=Men&sleeve=Full

GET /api/products/:id

POST /api/cart (or handle in client)

POST /api/checkout → initiates payment with SSLCOMMERZ

POST /api/payment/callback → receives IPN from SSLCOMMERZ

GET /api/admin/orders (protected)

etc.

