'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Play, Image, User, LogOut, Upload, Zap, Star, UserCircle, Menu, X } from 'lucide-react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import ProductAnimationTool from '@/components/tools/ProductAnimationTool';
import BackgroundEditingTool from '@/components/tools/BackgroundEditingTool';
import ModelMockupTool from '@/components/tools/ModelMockupTool';

type ToolType = 'animation' | 'background' | 'mockup';

export default function Dashboard() {
  const [activeTool, setActiveTool] = useState<ToolType | null>(null);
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
      mockup: ModelMockupTool
    };

    const ToolComponent = toolComponents[activeTool];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 overflow-hidden relative">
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

              {/* User Info */}
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <UserCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {user.displayName || user.email}
                  </p>
                  <p className="text-xs text-gray-400">Premium User</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 p-6">
              <nav className="space-y-2">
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
          <div className="relative z-40 bg-black/20 backdrop-blur-lg border-b border-gray-800/50">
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 overflow-hidden relative">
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

            {/* User Info */}
            <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.displayName || user.email}
                </p>
                <p className="text-xs text-gray-400">Premium User</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-6">
            <nav className="space-y-2">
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
        <div className="relative z-40 bg-black/20 backdrop-blur-lg border-b border-gray-800/50">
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
                >
                  <Card
                    className="group relative overflow-hidden bg-gray-800/50 border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 cursor-pointer backdrop-blur-sm"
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

                    <CardContent>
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
    </div>
  );
}
