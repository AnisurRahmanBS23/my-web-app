'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

interface Product {
  id: number
  title: string
  slug: string
  description: string
  price: number
  images: string[]
  stock: number
  category: {
    id: number
    name: string
    slug: string
  }
  sleeveType: {
    id: number
    name: string
    slug: string
  }
}

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [sleeveTypes, setSleeveTypes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const selectedCategory = searchParams.get('category')
  const selectedSleeve = searchParams.get('sleeve')
  const featured = searchParams.get('featured')

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (selectedCategory) params.append('category', selectedCategory)
        if (selectedSleeve) params.append('sleeve', selectedSleeve)
        if (featured) params.append('featured', featured)
        if (searchTerm) params.append('search', searchTerm)

        const [productsRes, categoriesRes, sleeveTypesRes] = await Promise.all([
          fetch(`/api/products?${params.toString()}`),
          fetch('/api/categories'),
          fetch('/api/sleeve-types'),
        ])

        const productsData = await productsRes.json()
        const categoriesData = await categoriesRes.json()
        const sleeveTypesData = await sleeveTypesRes.json()

        setProducts(productsData)
        setCategories(categoriesData)
        setSleeveTypes(sleeveTypesData)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [selectedCategory, selectedSleeve, featured, searchTerm])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {selectedCategory
              ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}'s T-Shirts`
              : featured
              ? 'Featured Products'
              : 'All Products'}
          </h1>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          <aside className="hidden lg:block">
            <div className="bg-white rounded-lg shadow p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Filters
              </h2>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Category
                </h3>
                <div className="space-y-2">
                  <Link
                    href="/products"
                    className={`block px-3 py-2 rounded-md text-sm ${
                      !selectedCategory
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    All
                  </Link>
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/products?category=${category.slug}`}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        selectedCategory === category.slug
                          ? 'bg-primary-50 text-primary-700 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Sleeve Types */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Sleeve Type
                </h3>
                <div className="space-y-2">
                  <Link
                    href={`/products${selectedCategory ? `?category=${selectedCategory}` : ''}`}
                    className={`block px-3 py-2 rounded-md text-sm ${
                      !selectedSleeve
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    All
                  </Link>
                  {sleeveTypes.map((sleeveType) => (
                    <Link
                      key={sleeveType.id}
                      href={`/products?${selectedCategory ? `category=${selectedCategory}&` : ''}sleeve=${sleeveType.slug}`}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        selectedSleeve === sleeveType.slug
                          ? 'bg-primary-50 text-primary-700 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {sleeveType.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                <p className="mt-4 text-gray-600">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">No products found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
