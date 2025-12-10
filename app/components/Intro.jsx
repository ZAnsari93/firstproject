"use client"
import React from "react";

export default function IntroPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-6">
      <div className="max-w-3xl text-center">
        
        {/* Glowing Circle / Avatar Placeholder */}
        <div className="flex justify-center mb-6">
          <div className="w-36 h-36 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-4xl font-bold">
              ZA
            </div>
          </div>
        </div>

        {/* Name & Title */}
        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-md">
          Zyaullah <span className="text-blue-400">Ansari</span>
        </h1>
        <p className="mt-4 text-gray-300 text-lg">
          Passionate Developer | Creative Thinker | Tech Enthusiast
        </p>

        {/* Stylish Divider */}
        <div className="mt-6 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>

        {/* About Section */}
        <p className="mt-6 text-gray-400 leading-relaxed">
          I love building clean, modern and impactful digital experiences.
          Always learning, always improving — and always excited to take on new
          challenges.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition">
            Portfolio
          </button>

          <button className="px-6 py-3 border border-gray-500 hover:border-blue-400 hover:text-blue-400 rounded-lg transition">
            Contact Me
          </button>
        </div>

      </div>
    </div>
  );
}
