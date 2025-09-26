'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Wand2, Play, Palette } from 'lucide-react';

const features = [
  {
    icon: Wand2,
    title: 'Generate Designs',
    description: 'Create stunning product designs instantly with our AI-powered generation engine. From concept to completion in seconds.',
    gradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950',
  },
  {
    icon: Play,
    title: 'Animate Products',
    description: 'Bring your products to life with dynamic animations. Create engaging showcases that captivate your audience.',
    gradient: 'from-purple-500 to-pink-600',
    bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950',
  },
  {
    icon: Palette,
    title: 'Change Backgrounds',
    description: 'Transform product environments with AI-powered background replacement. Perfect settings for every product.',
    gradient: 'from-green-500 to-teal-600',
    bgGradient: 'from-green-50 to-teal-50 dark:from-green-950 dark:to-teal-950',
  },
];

export default function FeatureHighlights() {
  return (
    <section id="features" className="py-24 bg-gray-900 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white dark:text-gray-100">
            Powerful AI Features
          </h2>
          <p className="text-xl text-gray-300 dark:text-gray-300 max-w-3xl mx-auto">
            Everything you need to create, animate, and showcase your products with the power of artificial intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className={`h-full border-0 bg-gradient-to-br ${feature.bgGradient} hover:shadow-2xl transition-all duration-300`}>
                  <CardContent className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>

                    <motion.div
                      className="mt-6 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-600"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                      viewport={{ once: true }}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
