'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Monitor, Smartphone } from 'lucide-react';

export default function DemoPreview() {
  return (
    <section id="demo" className="py-24 bg-gradient-to-br from-gray-900 via-black to-orange-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            See ePro AI in Action
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch how our AI transforms simple ideas into stunning product showcases in real-time.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Main Demo Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative bg-gray-800 rounded-3xl shadow-2xl overflow-hidden mb-8"
          >
            {/* Mock Browser Header */}
            <div className="bg-gray-700 px-6 py-4 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex-1 bg-gray-600 rounded-lg px-4 py-2 text-sm text-gray-300">
                epro-ai.com/dashboard
              </div>
            </div>

            {/* Demo Content */}
            <div className="p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Before/After */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white">
                    From Concept to Stunning Visual
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Before */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="bg-gray-700 rounded-xl p-6"
                    >
                      <div className="text-sm text-gray-400 mb-2">INPUT</div>
                      <div className="bg-gray-600 rounded-lg p-4 text-gray-300">
                        &quot;Modern wireless headphones, sleek design, premium materials&quot;
                      </div>
                    </motion.div>

                    {/* Arrow */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="flex justify-center"
                    >
                      <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                    </motion.div>

                    {/* After */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-orange-900 to-orange-800 rounded-xl p-6"
                    >
                      <div className="text-sm text-orange-400 mb-2">OUTPUT</div>
                      <div className="aspect-video bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center">
                        <div className="text-gray-400 text-center">
                          <Monitor className="w-12 h-12 mx-auto mb-2" />
                          <p>3D Product Render</p>
                          <p className="text-sm">with Animation & Background</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Right: Video Placeholder */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="aspect-video bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl">
                    {/* Play Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-6 border border-white/30 group"
                    >
                      <Play className="w-12 h-12 text-white group-hover:scale-110 transition-transform" fill="currentColor" />
                    </motion.button>

                    {/* Floating Elements */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg p-3"
                    >
                      <Smartphone className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Demo Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    {[
                      { label: 'Generation Time', value: '< 30s' },
                      { label: 'Quality Score', value: '98%' },
                      { label: 'Variations', value: '∞' },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center bg-gray-800 rounded-lg p-3 shadow-lg"
                      >
                        <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
                        <div className="text-sm text-gray-300">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg font-semibold rounded-full">
              Start Creating Now
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
