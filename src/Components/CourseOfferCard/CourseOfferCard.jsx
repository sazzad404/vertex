import React from "react";
import { Sparkles, Clock, ArrowRight, Zap } from "lucide-react";

export default function CourseOfferCard() {
  return (
    <section className="py-16 px-4  via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto">
        {/* Main Offer Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 p-1 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
          {/* Inner Glass Card */}
          <div className="rounded-3xl bg-white/95 backdrop-blur-lg p-8 md:p-12 lg:p-14 relative">
            {/* Floating Limited Badge - Animated */}
            <div className="absolute -top-5 -right-5 animate-bounce">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold text-lg uppercase tracking-wide">
                <Sparkles className="w-6 h-6 animate-pulse" />
                Limited Offer
                <Zap className="w-5 h-5" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Left Side - Text Content */}
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                  Launch Offer
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                    75% OFF
                  </span>
                  <span className="text-2xl md:text-3xl font-medium text-gray-600 block mt-2">
                    All Premium Courses
                  </span>
                </h2>

                <p className="text-lg text-gray-600 leading-relaxed">
                  Enroll now and get lifetime access to 50+ professional courses
                  including Web Development, UI/UX, React, Node.js & more!
                </p>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-5 h-5 text-red-500" />
                    <span className="font-semibold animate-pulse text-red-600">
                      Ends in 3 Days
                    </span>
                  </div>
                </div>

                {/* CTA Button with hover animation */}
                <button className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <span className="relative z-10">Grab the Offer Now</span>
                  <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                </button>
              </div>

              {/* Right Side - Price Box */}
              <div className="flex justify-center md:justify-end">
                <div className="relative">
                  {/* Original Price */}
                  <div className="text-center mb-4">
                    <p className="text-gray-500 text-sm">Regular Price</p>
                    <p className="text-3xl text-gray-400 line-through">$999</p>
                  </div>

                  {/* Discounted Price - Animated Scale */}
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500 animate-pulse">
                    <p className="text-sm font-medium opacity-90">
                      Special Launch Price
                    </p>
                    <div className="text-6xl font-black my-2">$249</div>
                    <p className="text-sm opacity-90">One-time payment</p>
                    <div className="mt-4 bg-white/20 rounded-full px-4 py-2 text-sm font-bold inline-block">
                      Save $750!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
