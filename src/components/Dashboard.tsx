'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Play, Image, User, LogOut, Upload, Zap, Star, UserCircle, Menu, X, CreditCard, HeadphonesIcon, Check, HelpCircle, MessageCircle, Mail, Phone, Clock, CheckCircle, AlertCircle, Send, FileText, Users, Copy, Share2, Gift, Trophy, Target, Smile, Heart, ThumbsUp } from 'lucide-react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import ProductAnimationTool from '@/components/tools/ProductAnimationTool';
import BackgroundEditingTool from '@/components/tools/BackgroundEditingTool';
import ModelMockupTool from '@/components/tools/ModelMockupTool';
import ChatbotTool from '@/components/tools/ChatbotTool';
import Profile from '@/components/Profile';

// Embedded content components (without headers)
function PricingContent() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      price: billingCycle === 'monthly' ? 9 : 99,
      description: 'Perfect for small businesses and freelancers',
      icon: Sparkles,
      features: [
        '100 AI generations per month',
        'Basic background removal',
        'Standard resolution exports',
        'Email support',
        'Basic analytics'
      ],
      popular: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Professional',
      price: billingCycle === 'monthly' ? 29 : 299,
      description: 'Ideal for growing businesses and agencies',
      icon: Star,
      features: [
        'Unlimited AI generations',
        'Advanced background removal',
        'High resolution exports (4K)',
        'Priority support',
        'Advanced analytics',
        'API access'
      ],
      popular: true,
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Enterprise',
      price: billingCycle === 'monthly' ? 99 : 999,
      description: 'For large organizations with heavy usage',
      icon: Zap,
      features: [
        'Everything in Professional',
        'Custom AI model training',
        'White-label solutions',
        'Dedicated account manager',
        'SLA guarantee',
        'Custom integrations'
      ],
      popular: false,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Billing Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-4 bg-gray-800/50 p-1 rounded-xl backdrop-blur-sm">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              billingCycle === 'monthly'
                ? 'bg-orange-500 text-white'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              billingCycle === 'yearly'
                ? 'bg-orange-500 text-white'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Yearly
            <Badge className="ml-2 bg-green-500/20 text-green-400 border-green-500/30">
              Save 17%
            </Badge>
          </button>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="h-full"
          >
            <Card
              className={`relative overflow-hidden bg-gray-800/50 border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm h-full flex flex-col ${
                plan.popular ? 'ring-2 ring-orange-500/50' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4 flex-shrink-0">
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>

                <CardTitle className="text-2xl text-white mb-2">{plan.name}</CardTitle>

                <div className="text-center mb-4">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-400 ml-1">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                </div>

                <CardDescription className="text-gray-400 min-h-[3rem] flex items-center justify-center">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-orange-400" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className={`w-full mt-auto ${plan.popular ? 'bg-orange-600 hover:bg-orange-700' : 'bg-gray-700 hover:bg-gray-600'} text-white font-semibold py-3 rounded-xl transition-colors duration-200`}>
                  {plan.popular ? 'Get Started' : 'Choose Plan'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h3 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            {
              question: 'Can I change my plan anytime?',
              answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'
            },
            {
              question: 'What payment methods do you accept?',
              answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.'
            },
            {
              question: 'Is there a free trial?',
              answer: 'Yes, we offer a 7-day free trial with 50 AI generations to test our services.'
            }
          ].map((faq, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h4 className="text-white font-semibold mb-2">{faq.question}</h4>
                <p className="text-gray-400">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CustomerServiceContent() {
  const [activeTab, setActiveTab] = useState<'help' | 'contact' | 'status'>('help');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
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
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-300 hover:text-white'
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
          className="space-y-6"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Help Center</h2>
            <p className="text-gray-400">Find answers to common questions and get help with our AI tools</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm h-full">
                  <CardContent className="p-6">
                    <h3 className="text-white font-semibold mb-3">{faq.question}</h3>
                    <p className="text-gray-400">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'contact' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-gray-400">Get in touch with our support team</p>
          </div>

          {/* Support Channels */}
          <div className="grid md:grid-cols-3 gap-6">
            {supportChannels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <channel.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{channel.title}</h3>
                    <p className="text-gray-400 mb-2">{channel.description}</p>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {channel.status}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-gray-700/50 border-gray-600 text-white"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="bg-gray-700/50 border-gray-600 text-white"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-gray-700/50 border-gray-600 text-white"
                    placeholder="Describe your issue or question..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl">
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
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">System Status</h2>
            <p className="text-gray-400">Real-time status of our AI services</p>
          </div>

          <div className="space-y-4">
            {[
              { service: 'AI Image Processing', status: 'operational', uptime: '99.9%' },
              { service: 'Background Removal', status: 'operational', uptime: '99.8%' },
              { service: 'Product Animation', status: 'operational', uptime: '99.7%' },
              { service: 'Model Mockup', status: 'operational', uptime: '99.9%' },
              { service: 'API Services', status: 'operational', uptime: '99.6%' }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        <div>
                          <h3 className="text-white font-semibold">{service.service}</h3>
                          <p className="text-gray-400 text-sm">Uptime: {service.uptime}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        Operational
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function InviteFriendsContent({ user }: { user: any }) {
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [invitesSent, setInvitesSent] = useState(42);
  const [friendsJoined, setFriendsJoined] = useState(15);
  const [creditsEarned, setCreditsEarned] = useState(750);

  const copyReferralCode = () => {
    if (!referralCode) return;
    navigator.clipboard.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Load existing referral code from Firebase
  useEffect(() => {
    const loadReferralCode = async () => {
      if (!user?.uid) {
        setIsLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists() && userDoc.data()?.referralCode) {
          setReferralCode(userDoc.data().referralCode);
        }
      } catch (error) {
        console.error('Error loading referral code:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadReferralCode();
  }, [user]);

  // Generate new referral code
  const generateReferralCode = async () => {
    if (!user?.uid || isGenerating) return;

    setIsGenerating(true);
    try {
      // Generate unique referral code using user ID and timestamp
      const timestamp = Date.now().toString(36).toUpperCase();
      const userIdSlice = user.uid.slice(-6).toUpperCase();
      const newReferralCode = `EPRO-${userIdSlice}-${timestamp}`;

      // Save to Firebase
      await setDoc(doc(db, 'users', user.uid), {
        referralCode: newReferralCode,
        email: user.email,
        displayName: user.displayName,
        createdAt: new Date().toISOString(),
        referralStats: {
          invitesSent: 0,
          friendsJoined: 0,
          creditsEarned: 0
        }
      }, { merge: true });

      setReferralCode(newReferralCode);
    } catch (error) {
      console.error('Error generating referral code:', error);
      alert('Failed to generate referral code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const socialShareData = [
    {
      platform: 'X (Twitter)',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      color: 'from-gray-800 to-black',
      shareText: 'Just discovered ePro AI - the most incredible product design platform! 🚀 Create stunning animations and designs with AI. Join me with my referral code: ' + (referralCode || 'COMING-SOON'),
      url: 'https://twitter.com/intent/tweet'
    },
    {
      platform: 'Facebook',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'from-blue-600 to-blue-800',
      shareText: 'Check out ePro AI - amazing AI-powered product design tools! Use my code: ' + (referralCode || 'COMING-SOON'),
      url: 'https://facebook.com/sharer/sharer.php'
    },
    {
      platform: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      color: 'from-blue-700 to-blue-900',
      shareText: 'Incredible AI design platform that\'s revolutionizing product creation. Join with my referral: ' + (referralCode || 'COMING-SOON'),
      url: 'https://linkedin.com/sharing/share-offsite'
    },
    {
      platform: 'WhatsApp',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.89 3.488"/>
        </svg>
      ),
      color: 'from-green-500 to-green-700',
      shareText: 'Hey! Check out this amazing AI design platform I\'m using. Use my referral code: ' + (referralCode || 'COMING-SOON'),
      url: 'https://wa.me'
    }
  ];

  const rewardTiers = [
    { friends: 5, reward: '100 Credits', icon: Gift, achieved: true },
    { friends: 10, reward: '250 Credits + Pro Features', icon: Star, achieved: true },
    { friends: 25, reward: '500 Credits + Premium Month', icon: Trophy, achieved: false },
    { friends: 50, reward: '1000 Credits + Lifetime Pro', icon: Target, achieved: false }
  ];

  const recentActivity = [
    { name: 'Sarah M.', action: 'joined using your code', time: '2 hours ago', credits: 50 },
    { name: 'Mike R.', action: 'completed first project', time: '1 day ago', credits: 25 },
    { name: 'Emma L.', action: 'joined using your code', time: '2 days ago', credits: 50 },
    { name: 'David K.', action: 'upgraded to Pro', time: '3 days ago', credits: 100 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center relative"
      >
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full opacity-20"
              animate={{
                x: [0, 50, 0],
                y: [0, -30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 relative">
            <Users className="w-10 h-10 text-white" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
              <Gift className="w-4 h-4 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Invite Friends & Earn
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent"> Rewards</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            Share the AI magic with your friends and earn amazing rewards together. The more friends you invite, the more you both benefit!
          </p>
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Send className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">{invitesSent}</h3>
            <p className="text-blue-400 font-medium">Invites Sent</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Users className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">{friendsJoined}</h3>
            <p className="text-green-400 font-medium">Friends Joined</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">{creditsEarned}</h3>
            <p className="text-orange-400 font-medium">Credits Earned</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Referral Code Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Your Referral Code</h2>
              <p className="text-gray-400">
                {referralCode ? 'Share this code with friends to earn rewards' : 'Generate your unique referral code to start earning rewards'}
              </p>
            </div>
            
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full"
                />
                <span className="ml-3 text-gray-400">Loading...</span>
              </div>
            ) : referralCode ? (
              <>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="flex-1 max-w-md bg-gray-700/50 border-2 border-orange-500/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-mono font-bold text-orange-400 tracking-wider">{referralCode}</p>
                  </div>
                  <motion.button
                    onClick={copyReferralCode}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-xl transition-all duration-200 ${
                      copiedCode 
                        ? 'bg-green-500 text-white' 
                        : 'bg-orange-500 hover:bg-orange-600 text-white'
                    }`}
                  >
                    {copiedCode ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                  </motion.button>
                </div>

                {copiedCode && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-4"
                  >
                    <span className="text-green-400 font-medium">✅ Code copied to clipboard!</span>
                  </motion.div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={generateReferralCode}
                    disabled={isGenerating}
                    className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-xl text-lg"
                  >
                    {isGenerating ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"
                        />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-3" />
                        Generate Referral Code
                      </>
                    )}
                  </Button>
                </motion.div>
                <p className="text-gray-500 text-sm mt-4">Click to create your unique referral code</p>
              </div>
            )}

            <div className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Gift className="w-5 h-5 text-orange-400" />
                <span className="text-orange-400 font-medium">How It Works</span>
              </div>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Your friend joins using your code → You both get 50 credits</li>
                <li>• Friend completes first project → You get 25 bonus credits</li>
                <li>• Friend upgrades to Pro → You get 100 bonus credits</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Social Sharing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-400" />
              Share on Social Media
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {socialShareData.map((social, index) => (
                <motion.button
                  key={social.platform}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl bg-gradient-to-br ${social.color} text-white font-medium transition-all duration-200 hover:shadow-lg`}
                  onClick={() => {
                    const url = `${social.url}?text=${encodeURIComponent(social.shareText)}`;
                    window.open(url, '_blank');
                  }}
                >
                  <div className="flex items-center justify-center mb-2">{social.icon}</div>
                  <div className="text-sm">{social.platform}</div>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Reward Tiers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Reward Milestones
            </h3>
            <div className="space-y-4">
              {rewardTiers.map((tier, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    tier.achieved
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-gray-700/30 border-gray-600/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        tier.achieved ? 'bg-green-500' : 'bg-gray-600'
                      }`}>
                        <tier.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Refer {tier.friends} friends</p>
                        <p className={`text-sm ${tier.achieved ? 'text-green-400' : 'text-gray-400'}`}>
                          {tier.reward}
                        </p>
                      </div>
                    </div>
                    {tier.achieved && (
                      <div className="text-green-400">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          tier.achieved ? 'bg-green-500' : 'bg-orange-500'
                        }`}
                        style={{ 
                          width: tier.achieved ? '100%' : `${Math.min((friendsJoined / tier.friends) * 100, 100)}%` 
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {tier.achieved ? 'Completed!' : `${friendsJoined}/${tier.friends} friends`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-400" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{activity.name.split(' ')[0][0]}</span>
                    </div>
                    <div>
                      <p className="text-white text-sm">
                        <span className="font-medium">{activity.name}</span> {activity.action}
                      </p>
                      <p className="text-gray-400 text-xs">{activity.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-medium text-sm">+{activity.credits} credits</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <Card className="bg-gradient-to-br from-orange-500/20 via-pink-500/20 to-purple-600/20 border-orange-500/30 backdrop-blur-sm">
          <CardContent className="p-8">
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Heart className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-3">Ready to Share the Love?</h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Your friends will thank you for introducing them to the future of AI-powered design. Start sharing now!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={copyReferralCode}
                className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-xl"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy Referral Code
              </Button>
              <Button 
                variant="outline"
                className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10 py-3 px-6 rounded-xl"
                onClick={() => {
                  const shareText = `Check out ePro AI - amazing AI-powered design tools! Use my referral code: ${referralCode || 'COMING-SOON'} 🚀`;
                  if (navigator.share) {
                    navigator.share({ text: shareText });
                  } else {
                    navigator.clipboard.writeText(shareText);
                  }
                }}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share with Friends
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

type ViewType = 'dashboard' | 'profile' | 'pricing' | 'customer-service' | 'invite-friends';
type ToolType = 'animation' | 'background' | 'mockup' | 'chatbot';

export default function Dashboard() {
  const [activeTool, setActiveTool] = useState<ToolType | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [user, setUser] = useState<any>(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        router.push('/');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const tools = [
    {
      id: 'animation' as ToolType,
      title: 'Product Animation AI',
      description: 'Turn static product images into engaging animations with spins, zooms, and smooth motion effects.',
      icon: Play,
      color: 'from-blue-500 to-purple-600',
      features: ['Instant animations', 'Multiple effects', 'HD quality', 'Quick export']
    },
    {
      id: 'background' as ToolType,
      title: 'Background Editing AI',
      description: 'Remove or replace backgrounds with AI precision. Clean white backgrounds or lifestyle scenes.',
      icon: Image,
      color: 'from-green-500 to-teal-600',
      features: ['One-click removal', 'Preset scenes', 'Perfect edges', 'Batch processing']
    },
    {
      id: 'mockup' as ToolType,
      title: 'Model Mockup AI',
      description: 'Place your products onto professional model templates. Generate realistic mockups instantly.',
      icon: User,
      color: 'from-orange-500 to-red-600',
      features: ['Realistic results', 'Multiple poses', 'Custom branding', 'High resolution']
    },
    {
      id: 'chatbot' as ToolType,
      title: 'AI Chatbot Extension',
      description: 'Intelligent chatbot powered by AI for customer support, queries, and assistance.',
      icon: MessageCircle,
      color: 'from-purple-500 to-pink-600',
      features: ['AI-powered responses', 'Firebase authentication', 'Real-time chat', 'Customizable']
    }
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (activeTool) {
    const toolComponents = {
      animation: ProductAnimationTool,
      background: BackgroundEditingTool,
      mockup: ModelMockupTool,
      chatbot: ChatbotTool
    };

    const ToolComponent = toolComponents[activeTool];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 relative">
        {/* Background Animation - Same as Landing Page */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-orange-400/30 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 8,
                delay: i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Side Panel */}
        <motion.div
          initial={{ x: -320 }}
          animate={{ x: isSidePanelOpen ? 0 : -320 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed left-0 top-0 h-full w-80 bg-gray-900/95 backdrop-blur-xl border-r border-orange-500/20 z-50 shadow-2xl"
        >
          <div className="flex flex-col h-full">
            {/* Side Panel Header */}
            <div className="p-6 border-b border-gray-800/50">
              <div className="flex items-center justify-between mb-6">
                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">ePro AI</h2>
                    <p className="text-xs text-gray-400">Dashboard</p>
                  </div>
                </motion.div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSidePanelOpen(false)}
                  className="text-gray-400 hover:text-white hover:bg-gray-800/50"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* User Info - Clickable Profile */}
              <motion.button
                onClick={() => {
                  setActiveView('profile');
                  setActiveTool(null);
                  setIsSidePanelOpen(false);
                }}
                className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl hover:bg-gray-700/50 transition-all duration-200 w-full text-left group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <UserCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {user.displayName || user.email}
                  </p>
                  <p className="text-xs text-gray-400">Premium User</p>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </motion.button>
            </div>

            {/* Navigation */}
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
              <nav className="space-y-2">
                {/* Dashboard Button */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Navigation
                  </h3>
                  <motion.button
                    onClick={() => {
                      setActiveView('dashboard');
                      setActiveTool(null);
                      setIsSidePanelOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                      activeView === 'dashboard' && !activeTool
                        ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                        : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Sparkles className="w-5 h-5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Dashboard</p>
                    </div>
                  </motion.button>

                  {/* Additional Menu Items */}
                  <motion.button
                    onClick={() => {
                      setActiveView('pricing');
                      setActiveTool(null);
                      setIsSidePanelOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                      activeView === 'pricing' && !activeTool
                        ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                        : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CreditCard className="w-5 h-5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Pricing</p>
                    </div>
                  </motion.button>

                  <motion.button
                    onClick={() => {
                      setActiveView('customer-service');
                      setActiveTool(null);
                      setIsSidePanelOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                      activeView === 'customer-service' && !activeTool
                        ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                        : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <HeadphonesIcon className="w-5 h-5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Customer Service</p>
                    </div>
                  </motion.button>

                  <motion.button
                    onClick={() => {
                      setActiveView('invite-friends');
                      setActiveTool(null);
                      setIsSidePanelOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                      activeView === 'invite-friends' && !activeTool
                        ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                        : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Users className="w-5 h-5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Invite Friends</p>
                    </div>
                  </motion.button>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    AI Tools
                  </h3>
                  <div className="space-y-1">
                    {tools.map((tool) => (
                      <motion.button
                        key={tool.id}
                        onClick={() => {
                          setActiveTool(tool.id);
                          setIsSidePanelOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                          activeTool === tool.id
                            ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                            : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <tool.icon className="w-5 h-5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{tool.title}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="border-t border-gray-800/50 pt-6">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Your Stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Images Processed</span>
                      <span className="text-orange-400 font-medium">12,847</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">AI Generations</span>
                      <span className="text-orange-400 font-medium">8,392</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Credits Used</span>
                      <span className="text-orange-400 font-medium">2,156</span>
                    </div>
                  </div>
                </div>
              </nav>
            </div>

            {/* Sign Out */}
            <div className="p-6 border-t border-gray-800/50">
              <Button
                onClick={handleSignOut}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar */}
          <div className="relative bg-black/20 backdrop-blur-lg border-b border-gray-800/50">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSidePanelOpen(true)}
                  className="text-gray-300 hover:text-white hover:bg-gray-800/50 lg:hidden"
                >
                  <Menu className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSidePanelOpen(!isSidePanelOpen)}
                  className="text-gray-300 hover:text-white hover:bg-gray-800/50 hidden lg:flex"
                >
                  <Menu className="w-5 h-5" />
                </Button>
                <div className="hidden lg:flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 text-sm">All systems operational</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 text-gray-300">
                  <UserCircle className="w-4 h-4" />
                  <span>Welcome back, {user.displayName || user.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tool Content */}
          <div className="relative z-30 p-6">
            <ToolComponent onBack={() => setActiveTool(null)} />
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidePanelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidePanelOpen(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 relative">
      {/* Background Animation - Same as Landing Page */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400/30 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {activeView === 'profile' ? (
        <Profile onBack={() => setActiveView('dashboard')} />
      ) : activeView === 'pricing' || activeView === 'customer-service' || activeView === 'invite-friends' ? (
        <>
          {/* Side Panel */}
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: isSidePanelOpen ? 0 : -320 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed left-0 top-0 h-full w-80 bg-gray-900/95 backdrop-blur-xl border-r border-orange-500/20 z-50 shadow-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Side Panel Header */}
              <div className="p-6 border-b border-gray-800/50">
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">ePro AI</h2>
                      <p className="text-xs text-gray-400">Dashboard</p>
                    </div>
                  </motion.div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSidePanelOpen(false)}
                    className="text-gray-400 hover:text-white hover:bg-gray-800/50"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* User Info */}
                <motion.button
                  onClick={() => {
                    setActiveView('profile');
                    setActiveTool(null);
                    setIsSidePanelOpen(false);
                  }}
                  className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl hover:bg-gray-700/50 transition-all duration-200 w-full text-left group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <UserCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {user.displayName || user.email}
                    </p>
                    <p className="text-xs text-gray-400">Premium User</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </motion.button>
              </div>

              {/* Navigation */}
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                <nav className="space-y-2">
                  {/* Main Navigation */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      Navigation
                    </h3>
                    <motion.button
                      onClick={() => {
                        setActiveView('dashboard');
                        setActiveTool(null);
                        setIsSidePanelOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        false  // This button is only shown when NOT on dashboard, so it can't be active
                          ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Sparkles className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Dashboard</p>
                      </div>
                    </motion.button>

                    {/* Additional Menu Items */}
                    <motion.button
                      onClick={() => {
                        setActiveView('pricing');
                        setActiveTool(null);
                        setIsSidePanelOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        activeView === 'pricing'
                          ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <CreditCard className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Pricing</p>
                      </div>
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        setActiveView('customer-service');
                        setActiveTool(null);
                        setIsSidePanelOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        false
                          ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HeadphonesIcon className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Customer Service</p>
                      </div>
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        setActiveView('invite-friends');
                        setActiveTool(null);
                        setIsSidePanelOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        activeView === 'invite-friends'
                          ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Users className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Invite Friends</p>
                      </div>
                    </motion.button>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      AI Tools
                    </h3>
                    <div className="space-y-1">
                      {tools.map((tool) => (
                        <motion.button
                          key={tool.id}
                          onClick={() => {
                            setActiveTool(tool.id);
                            setIsSidePanelOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                            activeTool === tool.id
                              ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                              : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <tool.icon className="w-5 h-5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{tool.title}</p>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="border-t border-gray-800/50 pt-6">
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      Your Stats
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Images Processed</span>
                        <span className="text-orange-400 font-medium">12,847</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">AI Generations</span>
                        <span className="text-orange-400 font-medium">8,392</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Credits Used</span>
                        <span className="text-orange-400 font-medium">2,156</span>
                      </div>
                    </div>
                  </div>
                </nav>
              </div>

              {/* Sign Out */}
              <div className="p-6 border-t border-gray-800/50">
                <Button
                  onClick={handleSignOut}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="relative bg-black/20 backdrop-blur-lg border-b border-gray-800/50">
              <div className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSidePanelOpen(true)}
                    className="text-gray-300 hover:text-white hover:bg-gray-800/50 lg:hidden"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSidePanelOpen(!isSidePanelOpen)}
                    className="text-gray-300 hover:text-white hover:bg-gray-800/50 hidden lg:flex"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                  <div className="hidden lg:flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm">All systems operational</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-2 text-gray-300">
                    <UserCircle className="w-4 h-4" />
                    <span>Welcome back, {user.displayName || user.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Content */}
            <main className="relative z-30 p-6 lg:ml-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto"
              >
                {activeView === 'pricing' ? <PricingContent /> : 
                 activeView === 'invite-friends' ? <InviteFriendsContent user={user} /> : 
                 <CustomerServiceContent />}
              </motion.div>
            </main>
          </div>

          {/* Overlay for mobile */}
          {isSidePanelOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsSidePanelOpen(false)}
            />
          )}
        </>
      ) : (
        <>
          {/* Side Panel */}
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: isSidePanelOpen ? 0 : -320 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed left-0 top-0 h-full w-80 bg-gray-900/95 backdrop-blur-xl border-r border-orange-500/20 z-50 shadow-2xl"
          >
        <div className="flex flex-col h-full">
          {/* Side Panel Header */}
          <div className="p-6 border-b border-gray-800/50">
            <div className="flex items-center justify-between mb-6">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">ePro AI</h2>
                  <p className="text-xs text-gray-400">Dashboard</p>
                </div>
              </motion.div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidePanelOpen(false)}
                className="text-gray-400 hover:text-white hover:bg-gray-800/50"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* User Info */}
            <motion.button
              onClick={() => {
                setActiveView('profile');
                setActiveTool(null);
                setIsSidePanelOpen(false);
              }}
              className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl hover:bg-gray-700/50 transition-all duration-200 w-full text-left group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.displayName || user.email}
                </p>
                <p className="text-xs text-gray-400">Premium User</p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </motion.button>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            <nav className="space-y-2">
              {/* Main Navigation */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Navigation
                </h3>
                <motion.button
                  onClick={() => {
                    setActiveView('dashboard');
                    setActiveTool(null);
                    setIsSidePanelOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                    false  // Dashboard button in side panel is never active since we're in side panel views
                      ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                      : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Sparkles className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Dashboard</p>
                  </div>
                </motion.button>

                {/* Additional Menu Items */}
                <motion.button
                  onClick={() => {
                    setActiveView('pricing');
                    setActiveTool(null);
                    setIsSidePanelOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                    (activeView as ViewType) === 'pricing'
                      ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                      : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CreditCard className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Pricing</p>
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setActiveView('customer-service');
                    setActiveTool(null);
                    setIsSidePanelOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                    (activeView as ViewType) === 'customer-service' && !activeTool
                      ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                      : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <HeadphonesIcon className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Customer Service</p>
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setActiveView('invite-friends');
                    setActiveTool(null);
                    setIsSidePanelOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                    (activeView as ViewType) === 'invite-friends'
                      ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                      : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Users className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Invite Friends</p>
                  </div>
                </motion.button>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  AI Tools
                </h3>
                <div className="space-y-1">
                  {tools.map((tool) => (
                    <motion.button
                      key={tool.id}
                      onClick={() => {
                        setActiveTool(tool.id);
                        setIsSidePanelOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        activeTool === tool.id
                          ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <tool.icon className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{tool.title}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="border-t border-gray-800/50 pt-6">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Your Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Images Processed</span>
                    <span className="text-orange-400 font-medium">12,847</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">AI Generations</span>
                    <span className="text-orange-400 font-medium">8,392</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Credits Used</span>
                    <span className="text-orange-400 font-medium">2,156</span>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          {/* Sign Out */}
          <div className="p-6 border-t border-gray-800/50">
            <Button
              onClick={handleSignOut}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <div className="relative bg-black/20 backdrop-blur-lg border-b border-gray-800/50">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidePanelOpen(true)}
                className="text-gray-300 hover:text-white hover:bg-gray-800/50 lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidePanelOpen(!isSidePanelOpen)}
                className="text-gray-300 hover:text-white hover:bg-gray-800/50 hidden lg:flex"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="hidden lg:flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm">All systems operational</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-gray-300">
                <UserCircle className="w-4 h-4" />
                <span>Welcome back, {user.displayName || user.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <main className="relative z-30 p-6 lg:ml-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-7xl mx-auto"
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Welcome to ePro AI
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Choose your AI tool below and start transforming your product images with cutting-edge technology.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="h-full"
                >
                  <Card
                    className="group relative overflow-hidden bg-gray-800/50 border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 cursor-pointer backdrop-blur-sm h-full flex flex-col"
                    onClick={() => setActiveTool(tool.id)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center`}>
                          <tool.icon className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="secondary" className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                          <Star className="w-3 h-3 mr-1" />
                          Pro
                        </Badge>
                      </div>

                      <CardTitle className="text-xl text-white group-hover:text-orange-400 transition-colors duration-200">
                        {tool.title}
                      </CardTitle>

                      <CardDescription className="text-gray-400 leading-relaxed">
                        {tool.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex-grow flex flex-col justify-between">
                      <div className="space-y-3 mb-6">
                        {tool.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                            <span className="text-sm text-gray-300">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className={`w-full bg-gradient-to-r ${tool.color} hover:opacity-90 text-white font-semibold group-hover:scale-105 transition-all duration-200`}
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        Launch Tool
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 grid md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {[
                { label: 'Images Processed', value: '12,847', icon: Image },
                { label: 'AI Generations', value: '8,392', icon: Sparkles },
                { label: 'Happy Users', value: '2,156', icon: User },
                { label: 'Uptime', value: '99.9%', icon: Zap }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 backdrop-blur-sm"
                >
                  <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {isSidePanelOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidePanelOpen(false)}
        />
      )}
      </>
      )}
    </div>
  );
}
