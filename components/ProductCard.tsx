import Link from 'next/link'
import Image from 'next/image'

interface Product {
  id: number
  title: string
  slug: string
  description: string
  price: number
  images: string[]
  stock: number
  category: {
    name: string
  }
  sleeveType: {
    name: string
  }
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 bg-gray-200">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No Image
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
            {product.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
              {product.category.name}
            </span>
            <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
              {product.sleeveType.name}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary-600">
              ৳{product.price.toFixed(2)}
            </span>
            {product.stock > 0 && product.stock <= 5 && (
              <span className="text-xs text-orange-600">
                Only {product.stock} left!
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
