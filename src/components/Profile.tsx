'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  UserCircle,
  Mail,
  Calendar,
  Zap,
  Image as ImageIcon,
  Sparkles,
  Trophy,
  Clock,
  ArrowLeft,
  Crown,
  Star,
  Activity,
  TrendingUp,
  Award,
  Target,
  User as UserIcon
} from 'lucide-react';
import { auth } from '@/lib/firebase';

interface ProfileProps {
  onBack: () => void;
}

export default function Profile({ onBack }: ProfileProps) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  // Mock data for demonstration
  const userStats = {
    totalTokens: 12500,
    usedTokens: 8750,
    remainingTokens: 3750,
    imagesProcessed: 1247,
    aiGenerations: 839,
    accountCreated: '2024-01-15',
    plan: 'Premium',
    level: 'Pro User'
  };

  const recentActivity = [
    { id: 1, action: 'Generated product animation', tool: 'Animation AI', tokens: 250, time: '2 hours ago', status: 'success' },
    { id: 2, action: 'Background removal', tool: 'Background AI', tokens: 150, time: '5 hours ago', status: 'success' },
    { id: 3, action: 'Model mockup creation', tool: 'Mockup AI', tokens: 300, time: '1 day ago', status: 'success' },
    { id: 4, action: 'Batch processing', tool: 'Background AI', tokens: 450, time: '2 days ago', status: 'success' },
    { id: 5, action: 'Product animation', tool: 'Animation AI', tokens: 200, time: '3 days ago', status: 'success' }
  ];

  const achievements = [
    { id: 1, title: 'First Generation', description: 'Created your first AI image', icon: Star, unlocked: true },
    { id: 2, title: 'Power User', description: 'Processed 100+ images', icon: Zap, unlocked: true },
    { id: 3, title: 'Animation Master', description: 'Created 50+ animations', icon: Activity, unlocked: true },
    { id: 4, title: 'Background Expert', description: 'Removed 200+ backgrounds', icon: Target, unlocked: false },
    { id: 5, title: 'Mockup Pro', description: 'Generated 100+ mockups', icon: Award, unlocked: false }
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
          <h1 className="text-2xl font-bold text-white">Profile & Analytics</h1>
        </div>
      </motion.div>

      <div className="relative z-10 p-6 space-y-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
            <UserCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{user.displayName || 'User'}</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
              <Crown className="w-3 h-3 mr-1" />
              {userStats.plan}
            </Badge>
            <Badge variant="outline" className="border-gray-600 text-gray-300">
              {userStats.level}
            </Badge>
          </div>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {user.email}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Joined {new Date(userStats.accountCreated).toLocaleDateString()}
            </div>
          </div>
        </motion.div>

        {/* Token Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-400" />
                Token Usage
              </CardTitle>
              <CardDescription className="text-gray-400">
                Your AI processing credits and usage statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Monthly Usage</span>
                  <span className="text-white font-medium">
                    {userStats.usedTokens.toLocaleString()} / {userStats.totalTokens.toLocaleString()} tokens
                  </span>
                </div>
                <Progress
                  value={(userStats.usedTokens / userStats.totalTokens) * 100}
                  className="h-3 bg-gray-700"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{userStats.remainingTokens.toLocaleString()} remaining</span>
                  <span>Resets in 12 days</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-700/30 rounded-xl">
                  <ImageIcon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{userStats.imagesProcessed.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Images Processed</div>
                </div>
                <div className="text-center p-4 bg-gray-700/30 rounded-xl">
                  <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{userStats.aiGenerations.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">AI Generations</div>
                </div>
                <div className="text-center p-4 bg-gray-700/30 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">+23%</div>
                  <div className="text-sm text-gray-400">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                Recent Activity
              </CardTitle>
              <CardDescription className="text-gray-400">
                Your latest AI processing activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                        {activity.tool === 'Animation AI' && <Sparkles className="w-5 h-5 text-orange-400" />}
                        {activity.tool === 'Background AI' && <ImageIcon className="w-5 h-5 text-green-400" />}
                        {activity.tool === 'Mockup AI' && <UserIcon className="w-5 h-5 text-blue-400" />}
                      </div>
                      <div>
                        <p className="text-white font-medium">{activity.action}</p>
                        <p className="text-sm text-gray-400">{activity.tool} • {activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-orange-400 font-medium">-{activity.tokens}</div>
                      <div className="text-xs text-gray-400">tokens</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-orange-400" />
                Achievements
              </CardTitle>
              <CardDescription className="text-gray-400">
                Your progress and milestones unlocked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`p-4 rounded-xl border transition-all duration-200 ${
                      achievement.unlocked
                        ? 'bg-orange-500/10 border-orange-500/30'
                        : 'bg-gray-700/30 border-gray-600/30 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        achievement.unlocked
                          ? 'bg-orange-500/20'
                          : 'bg-gray-600/20'
                      }`}>
                        <achievement.icon className={`w-5 h-5 ${
                          achievement.unlocked
                            ? 'text-orange-400'
                            : 'text-gray-500'
                        }`} />
                      </div>
                      {achievement.unlocked && (
                        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                          <Star className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <h3 className={`font-medium mb-1 ${
                      achievement.unlocked ? 'text-white' : 'text-gray-400'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
