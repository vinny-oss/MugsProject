import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <nav className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                MugAI
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/cart" className="text-gray-600 hover:text-gray-900">
                Cart
              </Link>
              <Link href="/designs" className="text-gray-600 hover:text-gray-900">
                My Designs
              </Link>
              <Link href="/login" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Design Your Perfect Mug with AI
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your imagination into reality. Describe your dream design,
            and watch as AI creates a unique mug just for you.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
          <Link
            href="/create"
            className="block w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition text-center"
          >
            Start Creating Your Mug
          </Link>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Design</h3>
            <p className="text-gray-600">
              Describe your vision and let DALL-E create stunning, unique designs instantly
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-4">👁️</div>
            <h3 className="text-xl font-semibold mb-2">Live Preview</h3>
            <p className="text-gray-600">
              See your design on a realistic mug mockup before you buy
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              High-quality printing and shipping powered by Printful
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
