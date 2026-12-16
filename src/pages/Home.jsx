import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navigation Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-indigo-600">
            BrandLogo
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-indigo-600 transition">Features</a>
            <a href="#about" className="hover:text-indigo-600 transition">About</a>
            <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Log in
            </button>
            <button className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            Build better projects <span className="text-indigo-600">together</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
            A clean, modern starting point for our team project. Customize this layout, add your components, and ship faster.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="#get-started"
              className="bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Explore Features
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-gray-700 font-medium px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
            >
              View on GitHub
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Core Features</h2>
              <p className="text-gray-600 mt-2">Everything you need to get up and running quickly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-2">Fast Performance</h3>
                <p className="text-gray-600 text-sm">
                  Powered by Vite and React for instant server starts and lightning-fast updates.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-2">Responsive Design</h3>
                <p className="text-gray-600 text-sm">
                  Built with Tailwind CSS utility classes so it looks great on mobile, tablet, and desktop.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-2">Easy Collaboration</h3>
                <p className="text-gray-600 text-sm">
                  Modular structure makes it simple for multiple contributors to work without merge conflicts.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} BrandLogo. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#privacy" className="hover:text-white transition">Privacy</a>
            <a href="#terms" className="hover:text-white transition">Terms</a>
            <a href="#github" className="hover:text-white transition">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
