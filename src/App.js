import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [menu] = useState([
    { name: "Masala Chai", price: "₹15" },
    { name: "Ginger Chai", price: "₹20" },
    { name: "Paneer Pakoda", price: "₹50" },
    { name: "Mix Pakoda", price: "₹40" },
  ]);

  const images = [
    "https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg",
    "https://images.pexels.com/photos/30570738/pexels-photo-30570738.jpeg",
    "https://images.pexels.com/photos/13220364/pexels-photo-13220364.jpeg",
    "https://images.pexels.com/photos/11413997/pexels-photo-11413997.jpeg",
  ];

  const reviews = [
    { name: "Akanksha", text: "Best chai in East Kailash! 🔥" },
    { name: "Guddu", text: "Pakodas are super crispy 😍" },
    { name: "Abhishek", text: "Affordable and tasty!" },
  ];

  const [current, setCurrent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-gray-900 text-white min-h-screen">

      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
          <h1 className="font-bold text-lg">☕ Vivek Chai Corner</h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="#home" className="hover:text-yellow-400">Home</a>
            <a href="#menu" className="hover:text-yellow-400">Menu</a>
            <a href="#gallery" className="hover:text-yellow-400">Gallery</a>
            <a href="#reviews" className="hover:text-yellow-400">Reviews</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </nav>

          {/* Mobile Button */}
          <button className="md:hidden text-xl" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black px-4 pb-4 flex flex-col space-y-3 text-center">
            <a href="#home" onClick={()=>setMenuOpen(false)}>Home</a>
            <a href="#menu" onClick={()=>setMenuOpen(false)}>Menu</a>
            <a href="#gallery" onClick={()=>setMenuOpen(false)}>Gallery</a>
            <a href="#reviews" onClick={()=>setMenuOpen(false)}>Reviews</a>
            <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-6xl font-bold leading-tight"
        >
          Fresh Chai. Crispy Pakodas. <br />
          <span className="text-yellow-400">Pure Street Taste ☕</span>
        </motion.h1>

        <p className="mt-4 text-gray-300 max-w-md">
          Experience the authentic taste of roadside chai with freshly made pakodas.
          Perfect for your morning boost or evening cravings.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => window.location.href = "#menu"}
            className="bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold"
          >
            View Menu
          </button>

          <button
            onClick={() => window.open("https://wa.me/919801237617")}
            className="border border-yellow-400 px-6 py-2 rounded-full"
          >
            Order Now
          </button>
        </div>
      </section>

      {/* Carousel */}
      <section id="gallery" className="py-16 text-center">
        <h2 className="text-2xl font-bold mb-6">Gallery</h2>
        <div className="max-w-3xl mx-auto px-4">
          <img src={images[current]} alt="" className="rounded-xl w-full h-64 object-cover" />
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-16 px-4">
        <h2 className="text-2xl font-bold text-center mb-8">Menu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {menu.map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <h3>{item.name}</h3>
                <p className="text-yellow-400">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 bg-gray-800 text-center">
        <h2 className="text-2xl font-bold mb-6">Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
          {reviews.map((r, i) => (
            <div key={i} className="bg-gray-900 p-4 rounded-lg">
              <p>"{r.text}"</p>
              <h4 className="mt-2 text-yellow-400">- {r.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
    <section id="contact" className="py-16 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
      <h2 className="text-2xl font-bold text-center mb-10">Get in Touch</h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Info Card */}
        <div className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">Visit Our Stall</h3>

          <div className="space-y-3 text-gray-300">
            <p>📍 East Kailash, Delhi</p>
            <p>📞 +91 9801237617</p>
            <p>🕒 Open Daily: 8 AM – 10 PM</p>
          </div>

          <div className="mt-6">
            <button
              onClick={() => window.open("https://maps.google.com/?q=East Kailash Delhi")}
              className="bg-yellow-400 text-black px-5 py-2 rounded-full font-medium"
            >
              View Location
            </button>
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-700 flex flex-col justify-center items-center text-center">
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">Quick Order</h3>

          <p className="text-gray-300 mb-6">
            Craving chai? Order instantly on WhatsApp and enjoy fresh snacks!
          </p>

          <button
            onClick={() => window.open("https://wa.me/919801237617")}
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full text-white font-semibold shadow-md"
          >
            Order on WhatsApp
          </button>
        </div>

      </div>
    </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6">
          <div>
            <h3 className="font-bold">☕ Vivek Chai Corner</h3>
            <p className="text-sm mt-2">Street chai & snacks</p>
            <p className="mt-2 text-sm">📍 East Kailash, Delhi</p>
          </div>

          <div>
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=East%20Kailash%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-40 rounded-lg"
            ></iframe>
          </div>
        </div>

        <p className="text-center text-sm mt-6">© 2026 Vivek Chai Corner</p>
      </footer>
    </div>
  );
}
