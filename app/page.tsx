import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              <span className="block">Premium Quality</span>
              <span className="block mt-2">T-Shirts for Everyone</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-primary-100">
              Discover our collection of comfortable and stylish t-shirts.
              Available in full-sleeves and half-sleeves for men and women.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-white hover:bg-gray-50"
              >
                Shop Now
              </Link>
              <Link
                href="/products?featured=true"
                className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-primary-700"
              >
                View Featured
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Find the perfect t-shirt for your style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Men's Category */}
          <Link
            href="/products?category=men"
            className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-blue-500 to-blue-700">
              <div className="flex items-center justify-center h-64">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold mb-2">Men's Collection</h3>
                  <p className="text-lg">Explore our men's t-shirts</p>
                </div>
              </div>
            </div>
          </Link>

          {/* Women's Category */}
          <Link
            href="/products?category=women"
            className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-pink-500 to-pink-700">
              <div className="flex items-center justify-center h-64">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold mb-2">Women's Collection</h3>
                  <p className="text-lg">Explore our women's t-shirts</p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Sleeve Types Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Choose Your Style
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Full-sleeves or half-sleeves? We have both!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Full-Sleeves
              </h3>
              <p className="text-gray-600 mb-6">
                Perfect for cooler weather and a more formal look
              </p>
              <Link
                href="/products?sleeve=full"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
              >
                Shop Full-Sleeves
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Half-Sleeves
              </h3>
              <p className="text-gray-600 mb-6">
                Ideal for warmer days and casual wear
              </p>
              <Link
                href="/products?sleeve=half"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
              >
                Shop Half-Sleeves
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-primary-600 mb-4">
              <svg
                className="w-12 h-12 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Premium Quality
            </h3>
            <p className="text-gray-600">
              Made from the finest materials for maximum comfort
            </p>
          </div>

          <div>
            <div className="text-primary-600 mb-4">
              <svg
                className="w-12 h-12 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Affordable Prices
            </h3>
            <p className="text-gray-600">
              Great quality at prices that won't break the bank
            </p>
          </div>

          <div>
            <div className="text-primary-600 mb-4">
              <svg
                className="w-12 h-12 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Quick and reliable shipping across Bangladesh
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
