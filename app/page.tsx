"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-600">ProjectPro</h1>
        <nav className="space-x-6">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-20 max-w-6xl mx-auto">
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold leading-tight mb-6">
            Build Projects Faster <br /> with <span className="text-indigo-600">ProjectPro</span>
          </h2>
          <p className="text-gray-600 mb-6">
            A simple platform to showcase, manage, and deploy your projects
            efficiently.
          </p>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>

        <Image
          src="/photo.jpg"
          alt="Hero Image"
          width={400}
          height={300}
          className="mt-10 md:mt-0"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h3 className="text-3xl font-bold text-center mb-12">
            Features
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-2">Fast Development</h4>
              <p className="text-gray-600">
                Build and deploy projects quickly with modern tools.
              </p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-2">Responsive Design</h4>
              <p className="text-gray-600">
                Looks great on mobile, tablet, and desktop devices.
              </p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow">
              <h4 className="text-xl font-semibold mb-2">Easy Customization</h4>
              <p className="text-gray-600">
                Modify layouts and styles easily using Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">
          Ready to build something amazing?
        </h3>
        <p className="text-gray-600 mb-6">
          Start your journey with ProjectPro today.
        </p>
        <button className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          Start Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center">
        © 2025 ProjectPro. All rights reserved.
      </footer>

    </div>
  );
}
