"use client";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-yellow-400 text-white min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/30 backdrop-blur-md fixed w-full top-0 z-50">
        <h1 className="text-2xl font-bold">🎡 MES WonderWorld</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#attractions" className="hover:text-yellow-300">Attractions</a>
          <a href="#events" className="hover:text-yellow-300">Events</a>
          <a href="#dining" className="hover:text-yellow-300">Dining</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </div>
        <Link href="/booking">
          <button className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg hover:scale-105 transition">
            Book Now
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col justify-center items-center flex-grow text-center px-6 pt-28">
        <h2 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
          A Magical Adventure Awaits! ✨
        </h2>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">
          Experience thrills, magic, and unforgettable moments at Kochi’s most exciting amusement park.
        </p>
        <Link href="/booking">
          <button className="mt-6 bg-pink-600 px-6 py-3 text-lg font-bold rounded-xl hover:bg-pink-700 shadow-lg transition">
            🎟 Book Tickets
          </button>
        </Link>
      </header>

      {/* Highlights Section */}
      <section id="attractions" className="bg-white text-black py-16 px-8">
        <h3 className="text-3xl font-bold text-center mb-12">🌟 Highlights</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gradient-to-r from-pink-400 to-yellow-300 rounded-xl shadow-lg hover:scale-105 transition">
            🎢 <h4 className="text-xl font-bold">Thrilling Rides</h4>
            <p>Heart-pounding roller coasters and family-friendly rides for all ages.</p>
          </div>
          <div className="p-6 bg-gradient-to-r from-purple-400 to-pink-300 rounded-xl shadow-lg hover:scale-105 transition">
            🎭 <h4 className="text-xl font-bold">Live Shows & Events</h4>
            <p>Magical parades, stage performances, and seasonal festivals.</p>
          </div>
          <div className="p-6 bg-gradient-to-r from-yellow-400 to-orange-300 rounded-xl shadow-lg hover:scale-105 transition">
            🍔 <h4 className="text-xl font-bold">Dining & Shopping</h4>
            <p>Restaurants, cafes, and exclusive park merchandise.</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 px-8 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 text-white">
        <h3 className="text-3xl font-bold text-center mb-8">📸 Gallery</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <Image src="/ride1.jpg" alt="Ride" width={400} height={300} className="rounded-xl shadow-lg" />
          <Image src="/ride2.jpg" alt="Show" width={400} height={300} className="rounded-xl shadow-lg" />
          <Image src="/ride3.jpg" alt="Fireworks" width={400} height={300} className="rounded-xl shadow-lg" />
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white text-center py-6 mt-auto">
        <p>📍 MES WonderWorld, Kochi | 📞 +91 98765 43210</p>
        <p>© 2025 MES WonderWorld. All Rights Reserved.</p>
      </footer>
    </div>
  );
}


