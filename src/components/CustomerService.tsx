'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  HelpCircle,
  FileText,
  Users,
  Zap,
  Star
} from 'lucide-react';

interface CustomerServiceProps {
  onBack: () => void;
}

export default function CustomerService({ onBack }: CustomerServiceProps) {
  const [activeTab, setActiveTab] = useState<'help' | 'contact' | 'status'>('help');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const faqs = [
    {
      question: 'How do I get started with AI tools?',
      answer: 'Simply sign up for an account and choose from our three main AI tools: Product Animation, Background Editing, and Model Mockup. Each tool has step-by-step guides.'
    },
    {
      question: 'What file formats are supported?',
      answer: 'We support JPG, PNG, and WebP formats for input images. Output formats include the same plus high-resolution options.'
    },
    {
      question: 'How long does processing take?',
      answer: 'Most AI generations complete within 30-60 seconds. Complex animations may take up to 2 minutes.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. You\'ll continue to have access until the end of your billing period.'
    }
  ];

  const supportChannels = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      status: 'Online',
      color: 'text-green-400'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us a detailed message',
      status: '24/7',
      color: 'text-blue-400'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      status: 'Mon-Fri 9AM-6PM EST',
      color: 'text-orange-400'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 relative">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400/20 rounded-full"
            animate={{
              x: [0, 120, 0],
              y: [0, -80, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 10,
              delay: i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 relative z-60 p-6 border-b border-gray-800/50 backdrop-blur-lg bg-black/20"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-gray-300 hover:text-white hover:bg-gray-800/50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="w-px h-6 bg-gray-700" />
          <h1 className="text-2xl font-bold text-white">Customer Service</h1>
        </div>
      </motion.div>

      <div className="relative z-10 p-6 space-y-8">
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center"
        >
          <div className="inline-flex bg-gray-800/50 p-1 rounded-xl backdrop-blur-sm">
            {[
              { id: 'help', label: 'Help Center', icon: HelpCircle },
              { id: 'contact', label: 'Contact Us', icon: MessageCircle },
              { id: 'status', label: 'System Status', icon: CheckCircle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        {activeTab === 'help' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Help Center</h2>
              <p className="text-gray-400">Find answers to common questions and get started guides</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-400 mb-4">Can&apos;t find what you&apos;re looking for?</p>
              <Button
                onClick={() => setActiveTab('contact')}
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                Contact Support
              </Button>
            </div>
          </motion.div>
        )}

        {activeTab === 'contact' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
              <p className="text-gray-400">Get in touch with our support team</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {supportChannels.map((channel, index) => (
                <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm text-center">
                  <CardHeader>
                    <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <channel.icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <CardTitle className="text-lg text-white">{channel.title}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {channel.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge className={`bg-gray-700 text-gray-300 border-gray-600 ${channel.color}`}>
                      {channel.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-white">Send us a Message</CardTitle>
                <CardDescription className="text-gray-400">
                  We&apos;ll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-gray-700/50 border-gray-600 text-white"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-gray-700/50 border-gray-600 text-white"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                    <Input
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="bg-gray-700/50 border-gray-600 text-white"
                      placeholder="How can we help?"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData, message: e.target.value})}
                      className="bg-gray-700/50 border-gray-600 text-white min-h-[120px]"
                      placeholder="Describe your issue or question..."
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'status' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">System Status</h2>
              <p className="text-gray-400">Real-time status of our services</p>
            </div>

            <div className="space-y-4">
              {[
                { service: 'AI Image Generation', status: 'operational', uptime: '99.9%' },
                { service: 'Background Removal', status: 'operational', uptime: '99.8%' },
                { service: 'Product Animation', status: 'operational', uptime: '99.9%' },
                { service: 'Model Mockup', status: 'operational', uptime: '99.7%' },
                { service: 'API Services', status: 'operational', uptime: '99.9%' },
                { service: 'Dashboard', status: 'operational', uptime: '100%' }
              ].map((service, index) => (
                <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        service.status === 'operational' ? 'bg-green-500' : 'bg-yellow-500'
                      }`} />
                      <div>
                        <h3 className="text-white font-medium">{service.service}</h3>
                        <p className="text-sm text-gray-400 capitalize">{service.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{service.uptime}</div>
                      <div className="text-sm text-gray-400">Uptime</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">All Systems Operational</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
