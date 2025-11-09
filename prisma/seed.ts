import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create sample products (in production, these would be synced from Printful)
  const product11oz = await prisma.product.upsert({
    where: { printfulId: '19' },
    update: {},
    create: {
      printfulId: '19',
      name: '11oz White Mug',
      description: 'Classic 11oz ceramic mug in glossy white finish',
      thumbnailUrl: 'https://via.placeholder.com/300x300/FFFFFF/000000?text=11oz+Mug',
    },
  })

  const product15oz = await prisma.product.upsert({
    where: { printfulId: '20' },
    update: {},
    create: {
      printfulId: '20',
      name: '15oz White Mug',
      description: 'Larger 15oz ceramic mug in glossy white finish',
      thumbnailUrl: 'https://via.placeholder.com/300x300/FFFFFF/000000?text=15oz+Mug',
    },
  })

  console.log('Created products:', { product11oz, product15oz })

  // Create product variants
  const variant11ozWhite = await prisma.productVariant.upsert({
    where: { printfulId: '4011' },
    update: {},
    create: {
      productId: product11oz.id,
      printfulId: '4011',
      name: '11oz White Mug',
      size: 'OZ_11',
      color: 'white',
      price: 14.99,
      currency: 'USD',
    },
  })

  const variant15ozWhite = await prisma.productVariant.upsert({
    where: { printfulId: '4012' },
    update: {},
    create: {
      productId: product15oz.id,
      printfulId: '4012',
      name: '15oz White Mug',
      size: 'OZ_15',
      color: 'white',
      price: 17.99,
      currency: 'USD',
    },
  })

  console.log('Created variants:', { variant11ozWhite, variant15ozWhite })

  // Create a demo admin user (optional)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@mugai.com' },
    update: {},
    create: {
      email: 'admin@mugai.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('Created admin user:', adminUser)

  console.log('Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
