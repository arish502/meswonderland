"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-purple-700 via-pink-600 to-yellow-400 text-white min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/30 backdrop-blur-md fixed w-full top-0 z-50">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide text-yellow-400 drop-shadow-lg">
          🎡 MES WonderWorld
        </h1>
        <div className="space-x-6 hidden md:flex text-lg">
          <a href="#about" className="hover:text-yellow-300 transition">About</a>
          <a href="#highlights" className="hover:text-yellow-300 transition">Attractions</a>
          <a href="#contact" className="hover:text-yellow-300 transition">Contact</a>
        </div>
        <Link href="/booking">
          <button className="bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg hover:scale-110 hover:bg-yellow-300 transition-all">
            Book Now
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col justify-center items-center text-center flex-grow px-6 pt-28 relative overflow-hidden">
        {/* Animated Background Circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 opacity-20 rounded-full blur-3xl animate-pulse delay-700"></div>

        <h2 className="text-6xl md:text-7xl font-extrabold mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] animate-fade-in">
          ✨ MES WonderWorld ✨
        </h2>
        <p className="text-xl md:text-2xl text-yellow-100 max-w-3xl mb-8 animate-fade-up">
          Where every moment is magical — step into Kochi’s most enchanting theme park filled with wonder, thrill, and joy!
        </p>

        <Link href="/booking">
          <button className="mt-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-black text-lg font-bold px-8 py-3 rounded-2xl shadow-lg hover:scale-110 transition-all hover:shadow-yellow-500/50">
            🎟 Reserve Your Adventure
          </button>
        </Link>

        <div className="absolute bottom-16 text-lg opacity-80 animate-bounce">
          ↓ Discover the Magic ↓
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-20 px-8 bg-gradient-to-b from-white via-gray-100 to-pink-100 text-gray-900 text-center">
        <h3 className="text-4xl font-extrabold text-pink-600 mb-6">Welcome to MES WonderWorld</h3>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-700">
          Dive into a realm where dreams meet excitement! From adrenaline-pumping roller coasters to mesmerizing parades, MES WonderWorld is a destination designed for every age and emotion.
          Join us for world-class attractions, delicious dining, and unforgettable moments at the heart of Kochi.
        </p>
      </section>

      {/* Highlights Section */}
      <section id="highlights" className="bg-gradient-to-br from-purple-600 via-pink-500 to-yellow-400 text-white py-20 px-8 text-center">
        <h3 className="text-4xl font-bold mb-12 drop-shadow-lg">🌟 Park Highlights</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl hover:scale-105 transition">
            🎢 <h4 className="text-2xl font-bold mt-2 mb-2 text-yellow-300">Thrilling Adventures</h4>
            <p className="text-lg">Experience rides that defy gravity and ignite your spirit of adventure!</p>
          </div>
          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl hover:scale-105 transition">
            🎭 <h4 className="text-2xl font-bold mt-2 mb-2 text-yellow-300">Spectacular Shows</h4>
            <p className="text-lg">Live performances, musical parades, and jaw-dropping light displays await you.</p>
          </div>
          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl hover:scale-105 transition">
            🍔 <h4 className="text-2xl font-bold mt-2 mb-2 text-yellow-300">Dining & Delights</h4>
            <p className="text-lg">Taste flavors from around the world at our themed restaurants and cafes.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black/90 text-white text-center py-10 mt-auto">
        <p className="text-lg mb-2">📍 MES WonderWorld, Marine Drive, Kochi, Kerala</p>
        <p className="mb-4">📞 +91 98765 43210 | ✉️ contact@meswonderworld.com</p>
        <div className="flex justify-center space-x-6 text-xl text-yellow-400 mb-6">
          <i className="fab fa-facebook hover:scale-110 transition"></i>
          <i className="fab fa-instagram hover:scale-110 transition"></i>
          <i className="fab fa-x-twitter hover:scale-110 transition"></i>
          <i className="fab fa-youtube hover:scale-110 transition"></i>
        </div>
        <p className="text-sm text-gray-400">© 2025 MES WonderWorld. All Rights Reserved.</p>
      </footer>
    </div>
  );
}



