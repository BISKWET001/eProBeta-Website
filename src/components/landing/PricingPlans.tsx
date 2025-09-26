'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 29,
    period: 'month',
    description: 'Perfect for individuals and small projects',
    features: [
      '50 AI generations per month',
      'Basic templates',
      'Standard quality exports',
      'Email support',
      '720p video exports',
    ],
    buttonText: 'Start Basic',
    popular: false,
    gradient: 'from-gray-500 to-gray-600',
  },
  {
    name: 'Pro',
    price: 79,
    period: 'month',
    description: 'Ideal for professionals and growing businesses',
    features: [
      '500 AI generations per month',
      'Premium templates & styles',
      'HD quality exports',
      'Priority support',
      '4K video exports',
      'Advanced customization',
      'Commercial license',
    ],
    buttonText: 'Start Pro',
    popular: true,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For teams and large-scale projects',
    features: [
      'Unlimited AI generations',
      'Custom templates & branding',
      'Ultra HD exports',
      '24/7 dedicated support',
      'API access',
      'Team collaboration',
      'Custom integrations',
      'Advanced analytics',
    ],
    buttonText: 'Contact Sales',
    popular: false,
    gradient: 'from-purple-500 to-pink-600',
  },
];

export default function PricingPlans() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Start creating stunning product designs today. Upgrade or downgrade at any time with no commitments.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 text-sm font-semibold">
                    <Star className="w-4 h-4 mr-1" fill="currentColor" />
                    Most Popular
                  </Badge>
                </motion.div>
              )}

              <Card className={`h-full relative overflow-hidden ${
                plan.popular 
                  ? 'border-2 border-blue-500 shadow-2xl bg-white dark:bg-gray-800' 
                  : 'border border-gray-200 dark:border-gray-700 shadow-lg bg-white dark:bg-gray-800'
              }`}>
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/30 dark:to-indigo-950/30" />
                )}
                
                <CardHeader className="text-center pb-8 relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                    viewport={{ once: true }}
                    className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <span className="text-2xl font-bold text-white">{plan.name[0]}</span>
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {plan.description}
                  </p>
                  
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900 dark:text-gray-100">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-gray-300 ml-2">
                      /{plan.period}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center"
                      >
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full py-6 text-lg font-semibold rounded-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white'
                        : 'bg-gray-900 hover:bg-gray-800 text-white dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-white dark:bg-gray-800 rounded-2xl px-8 py-6 shadow-lg">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">14-day free trial</span>
            </div>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">Cancel anytime</span>
            </div>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">No setup fees</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
