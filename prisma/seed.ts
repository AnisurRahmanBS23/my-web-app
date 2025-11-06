import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@tshirtshop.com' },
    update: {},
    create: {
      email: 'admin@tshirtshop.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })
  console.log('✓ Created admin user:', admin.email)

  // Create test user
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@test.com' },
    update: {},
    create: {
      email: 'user@test.com',
      password: userPassword,
      name: 'Test User',
      role: 'USER',
    },
  })
  console.log('✓ Created test user:', user.email)

  // Create categories
  const menCategory = await prisma.category.upsert({
    where: { slug: 'men' },
    update: {},
    create: {
      name: 'Men',
      slug: 'men',
    },
  })
  console.log('✓ Created category:', menCategory.name)

  const womenCategory = await prisma.category.upsert({
    where: { slug: 'women' },
    update: {},
    create: {
      name: 'Women',
      slug: 'women',
    },
  })
  console.log('✓ Created category:', womenCategory.name)

  // Create sleeve types
  const fullSleeve = await prisma.sleeveType.upsert({
    where: { slug: 'full' },
    update: {},
    create: {
      name: 'Full-Sleeves',
      slug: 'full',
    },
  })
  console.log('✓ Created sleeve type:', fullSleeve.name)

  const halfSleeve = await prisma.sleeveType.upsert({
    where: { slug: 'half' },
    update: {},
    create: {
      name: 'Half-Sleeves',
      slug: 'half',
    },
  })
  console.log('✓ Created sleeve type:', halfSleeve.name)

  // Delete all existing products to ensure a clean slate
  await prisma.product.deleteMany({})
  console.log('✓ Deleted all existing products')

  // Create sample products
  const products = [
    {
      title: 'Classic Black T-Shirt',
      slug: 'classic-black-tshirt-men-half',
      description: 'A timeless black t-shirt made from premium cotton. Perfect for everyday wear.',
      price: 599.00,
      images: ['https://via.placeholder.com/500/000000/FFFFFF?text=Black+T-Shirt'],
      stock: 50,
      featured: true,
      categoryId: menCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Navy Blue Full Sleeve',
      slug: 'navy-blue-full-sleeve-men',
      description: 'Comfortable navy blue full sleeve shirt for cooler weather.',
      price: 799.00,
      images: ['https://via.placeholder.com/500/000080/FFFFFF?text=Navy+Blue'],
      stock: 30,
      featured: true,
      categoryId: menCategory.id,
      sleeveTypeId: fullSleeve.id,
    },
    {
      title: 'White Premium Cotton',
      slug: 'white-premium-cotton-men-half',
      description: 'Premium quality white t-shirt made from 100% cotton.',
      price: 650.00,
      images: ['https://via.placeholder.com/500/FFFFFF/000000?text=White+T-Shirt'],
      stock: 45,
      featured: false,
      categoryId: menCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Red Casual Tee',
      slug: 'red-casual-tee-men-half',
      description: 'Bright red t-shirt perfect for casual outings.',
      price: 550.00,
      images: ['https://via.placeholder.com/500/FF0000/FFFFFF?text=Red+Tee'],
      stock: 25,
      featured: false,
      categoryId: menCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Grey Full Sleeve Comfort',
      slug: 'grey-full-sleeve-men',
      description: 'Comfortable grey full sleeve t-shirt for all occasions.',
      price: 750.00,
      images: ['https://via.placeholder.com/500/808080/FFFFFF?text=Grey+Full+Sleeve'],
      stock: 35,
      featured: false,
      categoryId: menCategory.id,
      sleeveTypeId: fullSleeve.id,
    },
    {
      title: 'Pink Elegance Half Sleeve',
      slug: 'pink-elegance-women-half',
      description: 'Elegant pink t-shirt designed for women. Soft and comfortable.',
      price: 650.00,
      images: ['https://via.placeholder.com/500/FFC0CB/000000?text=Pink+Elegance'],
      stock: 40,
      featured: true,
      categoryId: womenCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Black Stylish Full Sleeve',
      slug: 'black-stylish-women-full',
      description: 'Stylish black full sleeve t-shirt for women. Perfect for any season.',
      price: 850.00,
      images: ['https://via.placeholder.com/500/000000/FFFFFF?text=Black+Full+Sleeve'],
      stock: 28,
      featured: true,
      categoryId: womenCategory.id,
      sleeveTypeId: fullSleeve.id,
    },
    {
      title: 'White Classic Women Tee',
      slug: 'white-classic-women-half',
      description: 'Classic white t-shirt for women. Essential wardrobe item.',
      price: 600.00,
      images: ['https://via.placeholder.com/500/FFFFFF/000000?text=White+Classic'],
      stock: 55,
      featured: false,
      categoryId: womenCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Purple Trendy Half Sleeve',
      slug: 'purple-trendy-women-half',
      description: 'Trendy purple t-shirt that stands out. Comfortable fit.',
      price: 680.00,
      images: ['https://via.placeholder.com/500/800080/FFFFFF?text=Purple+Trendy'],
      stock: 22,
      featured: false,
      categoryId: womenCategory.id,
      sleeveTypeId: halfSleeve.id,
    },
    {
      title: 'Navy Full Sleeve Premium',
      slug: 'navy-full-sleeve-women',
      description: 'Premium navy full sleeve t-shirt for women.',
      price: 820.00,
      images: ['https://via.placeholder.com/500/000080/FFFFFF?text=Navy+Premium+Direct'],
      stock: 32,
      featured: false,
      categoryId: womenCategory.id,
      sleeveTypeId: fullSleeve.id,
    },
  ]

  for (const productData of products) {
    const product = await prisma.product.upsert({
      where: { slug: productData.slug },
      update: {},
      create: productData,
    })
    console.log('✓ Created product:', product.title)
  }

  console.log('✅ Database seeded successfully!')
  console.log('\nTest Credentials:')
  console.log('Admin - Email: admin@tshirtshop.com, Password: admin123')
  console.log('User - Email: user@test.com, Password: user123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
