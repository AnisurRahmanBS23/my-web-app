export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">T-Shirt Shop</h3>
            <p className="text-gray-300 text-sm">
              Premium quality t-shirts for men and women.
              Full-sleeves and half-sleeves available.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/products" className="text-gray-300 hover:text-white">
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/products?category=men"
                  className="text-gray-300 hover:text-white"
                >
                  Men's T-Shirts
                </a>
              </li>
              <li>
                <a
                  href="/products?category=women"
                  className="text-gray-300 hover:text-white"
                >
                  Women's T-Shirts
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/contact" className="text-gray-300 hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/shipping" className="text-gray-300 hover:text-white">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/returns" className="text-gray-300 hover:text-white">
                  Returns
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} T-Shirt Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
