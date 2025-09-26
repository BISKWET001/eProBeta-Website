'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Send, Copy, Check, Bot, User, Settings, Key } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { getIdToken } from 'firebase/auth';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotToolProps {
  onBack: () => void;
}

export default function ChatbotTool({ onBack }: ChatbotToolProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [showAuthToken, setShowAuthToken] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [hasAgreedToPrivacy, setHasAgreedToPrivacy] = useState(false);

  useEffect(() => {
    // Get Firebase auth token
    const getToken = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const token = await getIdToken(user);
          setAuthToken(token);
        }
      } catch (error) {
        console.error('Error getting auth token:', error);
      }
    };

    // Check if user has already agreed to privacy policy
    const hasAgreed = localStorage.getItem('chatbot-privacy-agreed');
    if (hasAgreed === 'true') {
      setHasAgreedToPrivacy(true);
      setShowAuthToken(true);
    }

    getToken();
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `I understand you said: "${userMessage.text}". This is a demo response. In a real implementation, this would connect to an AI service.`,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const copyAuthToken = async () => {
    if (authToken) {
      try {
        await navigator.clipboard.writeText(authToken);
        // You could add a toast notification here
      } catch (error) {
        console.error('Failed to copy token:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <Bot className="w-8 h-8 text-orange-500" />
                AI Chatbot Extension
              </h1>
              <p className="text-gray-400 mt-1">Intelligent conversational AI assistant</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="bg-gray-900/50 border-gray-800/50 backdrop-blur-xl h-[600px] flex flex-col">
              <CardHeader className="border-b border-gray-800/50">
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-orange-500" />
                  Chat Session
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Start a conversation with your AI assistant
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[70%] rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-800 text-gray-300'
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          {message.sender === 'user' ? (
                            <User className="w-4 h-4" />
                          ) : (
                            <Bot className="w-4 h-4" />
                          )}
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-800 text-gray-300 rounded-lg p-3 max-w-[70%]">
                        <div className="flex items-center gap-2">
                          <Bot className="w-4 h-4" />
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Input */}
                <div className="border-t border-gray-800/50 p-4">
                  <div className="flex gap-2">
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-400"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className="bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Settings Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gray-900/50 border-gray-800/50 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-500" />
                  Extension Settings
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Configure your chatbot extension
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Firebase Auth Token */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-2 flex items-center gap-2">
                    <Key className="w-4 h-4 text-orange-500" />
                    Firebase Authentication
                  </h3>
                  <p className="text-xs text-gray-400 mb-3">
                    Your Firebase auth token for chatbot login
                  </p>

                  {authToken ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          <Check className="w-3 h-3 mr-1" />
                          Connected
                        </Badge>
                        <Button
                          onClick={() => {
                            if (!hasAgreedToPrivacy) {
                              setShowPrivacyModal(true);
                            } else {
                              setShowAuthToken(!showAuthToken);
                            }
                          }}
                          variant="outline"
                          size="sm"
                          className="text-xs"
                        >
                          {showAuthToken ? 'Hide' : 'Show'} Token
                        </Button>
                      </div>

                      {showAuthToken && (
                        <div className="bg-gray-800/50 rounded p-2">
                          <p className="text-xs text-gray-300 font-mono break-all">
                            {authToken}
                          </p>
                          <Button
                            onClick={copyAuthToken}
                            variant="ghost"
                            size="sm"
                            className="mt-2 text-orange-400 hover:text-orange-300"
                          >
                            <Copy className="w-3 h-3 mr-1" />
                            Copy Token
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Badge variant="destructive" className="bg-red-500/20 text-red-400">
                      Not Connected
                    </Badge>
                  )}
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Features</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      AI-powered responses
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      Firebase authentication
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      Real-time chat
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      Customizable interface
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                      onClick={() => setMessages([{
                        id: '1',
                        text: 'Hello! I\'m your AI assistant. How can I help you today?',
                        sender: 'bot',
                        timestamp: new Date()
                      }])}
                    >
                      Clear Chat
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50"
                      onClick={() => {/* Export functionality */}}
                    >
                      Export Chat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Privacy Policy Modal */}
        <Dialog open={showPrivacyModal} onOpenChange={setShowPrivacyModal}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gray-900 border-gray-700 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-orange-500">
                Privacy Policy & Terms of Service for ePro AI Chatbot
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Please read and agree to continue
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 text-sm text-gray-300">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Privacy Policy</h3>
                <p className="text-orange-400 mb-2">Last Updated: September 25, 2025</p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Data Collection</h4>
                <p className="mb-2">We collect and process the following information:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Etsy conversation messages and chat history</li>
                  <li>User authentication data through Firebase</li>
                  <li>Language preferences</li>
                  <li>Seller and buyer names from Etsy conversations</li>
                  <li>Browser storage data for functionality</li>
                  <li>Usage analytics and error logs</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Data Usage</h4>
                <p className="mb-2">Your data is used to:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Provide AI-powered message suggestions</li>
                  <li>Improve response accuracy</li>
                  <li>Maintain conversation context</li>
                  <li>Authenticate users</li>
                  <li>Customize language preferences</li>
                  <li>Debug and improve service quality</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Data Protection</h4>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>All data is encrypted using SSL/TLS</li>
                  <li>Firebase secure authentication</li>
                  <li>Data is stored temporarily and cleared regularly</li>
                  <li>No permanent storage of conversation history</li>
                  <li>Limited data retention period of 30 days</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Third-Party Services</h4>
                <p className="mb-2">We utilize:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Firebase Authentication</li>
                  <li>Google Cloud Services</li>
                  <li>OpenAI API for message processing</li>
                  <li>Etsy's public API endpoints</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Terms of Service</h3>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Usage Agreement</h4>
                <p className="mb-2">By using ePro AI Chatbot, you agree to:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Use the service for legitimate Etsy business communications only</li>
                  <li>Not attempt to reverse engineer or modify the extension</li>
                  <li>Not use the service for spam, harassment, or prohibited content</li>
                  <li>Maintain account security and confidentiality</li>
                  <li>Comply with Etsy's terms of service</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Service Limitations</h4>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Service provided "as is" without warranties</li>
                  <li>No guarantee of 100% accurate translations or responses</li>
                      <li>Service may be modified or discontinued with notice</li>
                  <li>Usage limits may apply to prevent abuse</li>
                  <li>Response generation times may vary</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">User Responsibilities</h4>
                <p className="mb-2">Users must:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Verify AI-generated responses before sending</li>
                  <li>Maintain appropriate business communication standards</li>
                  <li>Report bugs or inappropriate responses</li>
                  <li>Keep authentication credentials secure</li>
                  <li>Comply with local laws and regulations</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Prohibited Actions</h4>
                <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Sharing access credentials</li>
                    <li>Automated or bulk message generation</li>
                    <li>Scraping or storing AI responses</li>
                    <li>Using for non-Etsy platforms</li>
                    <li>Modifying extension code</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Termination</h4>
                <p className="mb-2">We reserve the right to terminate service for:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Violation of terms</li>
                  <li>Suspicious activity</li>
                  <li>Extended inactivity</li>
                  <li>Abuse of service</li>
                  <li>Non-compliance with Etsy policies</li>
                </ul>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <p className="text-sm text-gray-400">
                  By using ePro AI Chatbot, you acknowledge reading and agreeing to these terms and privacy policy.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setShowPrivacyModal(false)}
                className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setShowPrivacyModal(false);
                  setHasAgreedToPrivacy(true);
                  setShowAuthToken(true);
                  localStorage.setItem('chatbot-privacy-agreed', 'true');
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                I Agree - Show Token
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}