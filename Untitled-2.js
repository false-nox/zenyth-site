import React from "react";
import { motion } from "framer-motion";

export default function ZenythWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" className="w-10 h-10" />
          <h1 className="text-2xl font-bold tracking-widest">ZENYTH</h1>
        </div>
        <div className="space-x-6 text-sm">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#team">Team</a>
          <a href="#results">Results</a>
          <a href="#live">Live</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex flex-col items-center justify-center text-center py-32">
        <motion.img
          src="/logo.png"
          alt="logo"
          className="w-24 mb-6"
          whileHover={{ scale: 1.1 }}
        />
        <h2 className="text-5xl font-bold mb-4">ZENYTH CLAN</h2>
        <p className="text-gray-400 mb-6">We don’t follow. We become the peak.</p>
        <button className="px-6 py-2 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black transition">
          Join the Clan
        </button>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-20 text-center max-w-3xl mx-auto">
        <h3 className="text-3xl font-semibold mb-4">About Us</h3>
        <p className="text-gray-400">
          Zenyth Clan is a competitive esports team focused on strategy, precision, and dominance.
        </p>
      </section>

      {/* Team */}
      <section id="team" className="px-8 py-20">
        <h3 className="text-3xl font-semibold text-center mb-10">Our Team</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["IGL", "Duelist", "Controller"].map((role, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-6 rounded-2xl text-center shadow-lg"
            >
              <img
                src={`/player${i + 1}.jpg`}
                alt="player"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-xl font-bold">Player {i + 1}</h4>
              <p className="text-gray-400">{role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Match Results */}
      <section id="results" className="px-8 py-20">
        <h3 className="text-3xl font-semibold text-center mb-10">Match Results</h3>
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="bg-gray-900 p-4 rounded-xl flex justify-between">
            <span>Zenyth vs Team X</span>
            <span className="text-green-400">2 - 0</span>
          </div>
          <div className="bg-gray-900 p-4 rounded-xl flex justify-between">
            <span>Zenyth vs Team Y</span>
            <span className="text-red-400">1 - 2</span>
          </div>
        </div>
      </section>

      {/* Live Stream */}
      <section id="live" className="px-8 py-20 text-center">
        <h3 className="text-3xl font-semibold mb-6">Live Stream</h3>
        <div className="flex justify-center">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
            title="Live Stream"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-20 text-center">
        <h3 className="text-3xl font-semibold mb-4">Contact</h3>
        <p className="text-gray-400">Email: zenythclan@gmail.com</p>
        <p className="text-gray-400">Facebook: @zenythclan</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-800 text-gray-500 text-sm">
        © 2026 Zenyth Clan. All rights reserved.
      </footer>
    </div>
  );
}
