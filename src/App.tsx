import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Bot, 
  Smartphone, 
  Globe, 
  Database, 
  Shield, 
  TrendingUp,
  Heart,
  Users,
  Zap,
  Brain,
  Activity,
  MessageCircle,
  BarChart3,
  CheckCircle,
  Star,
  ArrowRight,
  Code,
  Cpu,
  Cloud,
  Lock
} from 'lucide-react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const slides = [
    'hero',
    'problem',
    'solution',
    'technology',
    'bot-workflow',
    'business-impact',
    'medical-revolution',
    'helping-people',
    'implementation',
    'deliverables',
    'future',
    'cta'
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const HeroSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-500"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <Bot className="w-20 h-20 text-cyan-400 mx-auto mb-6 animate-bounce" />
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            MediBot AI
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-8 leading-relaxed">
            Revolutionary End-to-End Medical IT Solution
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Globe className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Web Platform</h3>
            <p className="text-gray-300">Next.js + React Ecosystem</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Smartphone className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Mobile App</h3>
            <p className="text-gray-300">React Native Cross-Platform</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Brain className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">AI Chatbot</h3>
            <p className="text-gray-300">OpenAI Powered Medical Assistant</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xl text-gray-300 mb-8">Transforming Healthcare Through Technology</p>
          <button 
            onClick={nextSlide}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Begin Journey <ArrowRight className="w-5 h-5 inline ml-2" />
          </button>
        </div>
      </div>
    </div>
  );

  const ProblemSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-white mb-12">Current Healthcare Challenges</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Limited Access</h3>
            <p className="text-gray-300 text-lg">Millions lack immediate access to medical consultation</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Rising Costs</h3>
            <p className="text-gray-300 text-lg">Healthcare expenses continue to increase exponentially</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Long Wait Times</h3>
            <p className="text-gray-300 text-lg">Patients wait hours or days for basic consultations</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Communication Gaps</h3>
            <p className="text-gray-300 text-lg">Poor communication between patients and providers</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Database className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Data Fragmentation</h3>
            <p className="text-gray-300 text-lg">Medical records scattered across multiple systems</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">24/7 Unavailability</h3>
            <p className="text-gray-300 text-lg">No round-the-clock medical guidance available</p>
          </div>
        </div>
      </div>
    </div>
  );

  const SolutionSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-cyan-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Our Revolutionary Solution</h2>
          <p className="text-2xl text-gray-300">One Platform. Infinite Possibilities. Unlimited Healthcare Access.</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Instant Medical Consultation</h3>
                <p className="text-gray-300 text-lg">24/7 AI-powered medical chatbot provides immediate responses to health queries</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Unified Platform</h3>
                <p className="text-gray-300 text-lg">Single backend powering both web and mobile applications seamlessly</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Intelligent Analytics</h3>
                <p className="text-gray-300 text-lg">Advanced reporting and insights to track health patterns and business metrics</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Enterprise Security</h3>
                <p className="text-gray-300 text-lg">Role-based authentication with JWT and comprehensive data protection</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-500">
              <div className="text-center mb-6">
                <Bot className="w-24 h-24 text-cyan-400 mx-auto mb-4 animate-pulse" />
                <h3 className="text-3xl font-bold text-white">MediBot Architecture</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                  <span className="text-white font-medium">Frontend (Web)</span>
                  <span className="text-cyan-400">Next.js + React</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                  <span className="text-white font-medium">Mobile App</span>
                  <span className="text-green-400">React Native</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                  <span className="text-white font-medium">Backend API</span>
                  <span className="text-purple-400">Node.js + Express</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                  <span className="text-white font-medium">Database</span>
                  <span className="text-orange-400">MongoDB Atlas</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                  <span className="text-white font-medium">AI Engine</span>
                  <span className="text-yellow-400">OpenAI + LangChain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TechnologySlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Cutting-Edge Technology Stack</h2>
          <p className="text-2xl text-gray-300">Built with industry-leading technologies for maximum performance and scalability</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Code className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3 text-center">Frontend</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• React.js / Next.js</li>
              <li>• TailwindCSS</li>
              <li>• TypeScript</li>
              <li>• Material UI</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Smartphone className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3 text-center">Mobile</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• React Native</li>
              <li>• NativeBase</li>
              <li>• Expo SDK</li>
              <li>• Push Notifications</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Cpu className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3 text-center">Backend</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• Node.js + Express</li>
              <li>• MongoDB Atlas</li>
              <li>• Redis Cache</li>
              <li>• JWT Authentication</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
            <Brain className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3 text-center">AI/ML</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• OpenAI GPT</li>
              <li>• LangChain</li>
              <li>• Vector Database</li>
              <li>• Medical Guardrails</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">Security & Performance Features</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <Lock className="w-6 h-6 text-green-400" />
                <span className="text-gray-300">End-to-End Encryption</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-blue-400" />
                <span className="text-gray-300">HIPAA Compliance</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cloud className="w-6 h-6 text-purple-400" />
                <span className="text-gray-300">Auto-Scaling</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="w-6 h-6 text-yellow-400" />
                <span className="text-gray-300">Real-time Updates</span>
              </div>
              <div className="flex items-center space-x-3">
                <Database className="w-6 h-6 text-cyan-400" />
                <span className="text-gray-300">Automated Backups</span>
              </div>
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-6 h-6 text-pink-400" />
                <span className="text-gray-300">Advanced Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const BotWorkflowSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">How MediBot AI Works</h2>
          <p className="text-2xl text-gray-300">Intelligent medical assistance powered by advanced AI technology</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                1
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Patient Input</h3>
                <p className="text-gray-300 text-lg">User describes symptoms, concerns, or health questions through chat interface</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                2
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">AI Processing</h3>
                <p className="text-gray-300 text-lg">OpenAI analyzes query using medical knowledge base and context understanding</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                3
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Medical Validation</h3>
                <p className="text-gray-300 text-lg">Guardrails ensure responses are medical-relevant and safety-compliant</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                4
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Intelligent Response</h3>
                <p className="text-gray-300 text-lg">Bot provides personalized medical guidance with recommendations and next steps</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                5
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">Data Storage</h3>
                <p className="text-gray-300 text-lg">Conversation history securely stored for future reference and pattern analysis</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="text-center mb-8">
                <Bot className="w-20 h-20 text-cyan-400 mx-auto mb-4 animate-pulse" />
                <h3 className="text-2xl font-bold text-white">MediBot Capabilities</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold mb-2">🩺 Symptom Analysis</h4>
                  <p className="text-gray-300 text-sm">Analyzes symptoms and suggests potential conditions</p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold mb-2">💊 Medication Information</h4>
                  <p className="text-gray-300 text-sm">Provides drug interactions and usage guidelines</p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold mb-2">🏥 Emergency Detection</h4>
                  <p className="text-gray-300 text-sm">Identifies urgent situations requiring immediate care</p>
                </div>
                
                <div className="bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold mb-2">📋 Health Tracking</h4>
                  <p className="text-gray-300 text-sm">Monitors health trends and provides insights</p>
                </div>
                
                <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold mb-2">🎯 Personalized Care</h4>
                  <p className="text-gray-300 text-sm">Tailored recommendations based on user history</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const BusinessImpactSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Explosive Business Growth Potential</h2>
          <p className="text-2xl text-gray-300">Transform your healthcare business with measurable ROI and scalable growth</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <TrendingUp className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Revenue Growth</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Patient Volume</span>
                  <span className="text-emerald-400 font-bold">+300%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Consultation Fees</span>
                  <span className="text-emerald-400 font-bold">+150%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Premium Services</span>
                  <span className="text-emerald-400 font-bold">+250%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <Users className="w-16 h-16 text-teal-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Customer Acquisition</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-teal-400 mr-2" /> 24/7 availability attracts patients</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-teal-400 mr-2" /> Instant responses reduce churn</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-teal-400 mr-2" /> Multi-platform accessibility</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <Zap className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Operational Efficiency</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Staff Workload</span>
                  <span className="text-yellow-400 font-bold">-60%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Response Time</span>
                  <span className="text-yellow-400 font-bold">-95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Operational Costs</span>
                  <span className="text-yellow-400 font-bold">-40%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Data-Driven Insights</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-purple-400 mr-2" /> Patient behavior analytics</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-purple-400 mr-2" /> Health trend predictions</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-purple-400 mr-2" /> Business performance metrics</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <Star className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Competitive Advantage</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-cyan-400 mr-2" /> First-mover advantage in AI health</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-cyan-400 mr-2" /> Superior patient experience</li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-cyan-400 mr-2" /> Scalable technology platform</li>
              </ul>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
              <Globe className="w-16 h-16 text-pink-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Market Expansion</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Geographic Reach</span>
                  <span className="text-pink-400 font-bold">Global</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Market Size</span>
                  <span className="text-pink-400 font-bold">$350B+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Growth Rate</span>
                  <span className="text-pink-400 font-bold">25% YoY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">ROI Projection (12 Months)</h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-emerald-400 mb-2">400%</div>
                <div className="text-gray-300">Return on Investment</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-teal-400 mb-2">$2M+</div>
                <div className="text-gray-300">Additional Revenue</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">50K+</div>
                <div className="text-gray-300">New Patients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">95%</div>
                <div className="text-gray-300">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const MedicalRevolutionSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-rose-900 to-red-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Revolutionizing Global Healthcare</h2>
          <p className="text-2xl text-gray-300">Transforming how millions access and receive medical care worldwide</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center">
                <Heart className="w-8 h-8 text-rose-400 mr-3" />
                Global Health Impact
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold text-rose-400 mb-2">3.6B</div>
                  <div className="text-gray-300">People with limited healthcare access</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold text-pink-400 mb-2">$4T</div>
                  <div className="text-gray-300">Annual global healthcare spending</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold text-red-400 mb-2">70%</div>
                  <div className="text-gray-300">Preventable diseases through early detection</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <div className="text-3xl font-bold text-orange-400 mb-2">24/7</div>
                  <div className="text-gray-300">Continuous health monitoring needed</div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center">
                <Zap className="w-8 h-8 text-yellow-400 mr-3" />
                Revolutionary Changes
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">Democratized Healthcare Access</h4>
                    <p className="text-gray-300">AI breaks down geographic and economic barriers to quality healthcare</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">Preventive Care Revolution</h4>
                    <p className="text-gray-300">Early detection and intervention preventing millions of complications</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">Personalized Medicine</h4>
                    <p className="text-gray-300">AI-driven insights creating tailored treatment plans for individuals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-white mb-8 text-center">Transformation Areas</h3>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-rose-500/20 to-pink-500/20 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Activity className="w-8 h-8 text-rose-400 mr-3" />
                    <h4 className="text-xl font-bold text-white">Emergency Response</h4>
                  </div>
                  <p className="text-gray-300">Instant triage and emergency guidance saving critical minutes in life-threatening situations</p>
                </div>
                
                <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Brain className="w-8 h-8 text-pink-400 mr-3" />
                    <h4 className="text-xl font-bold text-white">Mental Health Support</h4>
                  </div>
                  <p className="text-gray-300">24/7 mental health assistance reducing stigma and improving accessibility to care</p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Users className="w-8 h-8 text-purple-400 mr-3" />
                    <h4 className="text-xl font-bold text-white">Rural Healthcare</h4>
                  </div>
                  <p className="text-gray-300">Bringing specialist-level care to underserved rural communities worldwide</p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Globe className="w-8 h-8 text-blue-400 mr-3" />
                    <h4 className="text-xl font-bold text-white">Global Health Equity</h4>
                  </div>
                  <p className="text-gray-300">Reducing healthcare disparities and ensuring quality care for all populations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-rose-500/20 to-red-500/20 backdrop-blur-sm rounded-2xl p-8 max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-8">Healthcare Revolution by Numbers</h3>
            <div className="grid md:grid-cols-5 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-rose-400 mb-2">100M+</div>
                <div className="text-gray-300 text-sm">Lives Potentially Saved</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-pink-400 mb-2">$1T+</div>
                <div className="text-gray-300 text-sm">Healthcare Costs Reduced</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">195</div>
                <div className="text-gray-300 text-sm">Countries Impacted</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">80%</div>
                <div className="text-gray-300 text-sm">Faster Diagnosis</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
                <div className="text-gray-300 text-sm">Global Availability</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const HelpingPeopleSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Transforming Lives Every Day</h2>
          <p className="text-2xl text-gray-300">Real people, real impact, real change in healthcare accessibility</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Heart className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Emergency Situations</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-red-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🚨 Chest Pain Assessment</h4>
                <p className="text-gray-300 text-sm">Immediate triage guidance for potential heart attacks</p>
              </div>
              <div className="bg-orange-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🤒 High Fever in Children</h4>
                <p className="text-gray-300 text-sm">Urgent care recommendations for parents</p>
              </div>
              <div className="bg-yellow-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🩸 Bleeding Control</h4>
                <p className="text-gray-300 text-sm">Step-by-step emergency first aid instructions</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Users className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Chronic Care Support</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">💉 Diabetes Management</h4>
                <p className="text-gray-300 text-sm">Daily blood sugar monitoring and lifestyle advice</p>
              </div>
              <div className="bg-indigo-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🫀 Hypertension Tracking</h4>
                <p className="text-gray-300 text-sm">Blood pressure monitoring and medication reminders</p>
              </div>
              <div className="bg-purple-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🧠 Mental Health Check-ins</h4>
                <p className="text-gray-300 text-sm">Regular mood assessments and coping strategies</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Activity className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Preventive Care</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-green-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🏃‍♂️ Fitness Planning</h4>
                <p className="text-gray-300 text-sm">Personalized exercise routines and health goals</p>
              </div>
              <div className="bg-teal-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">🥗 Nutrition Guidance</h4>
                <p className="text-gray-300 text-sm">Dietary recommendations for specific health conditions</p>
              </div>
              <div className="bg-cyan-500/20 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">📅 Screening Reminders</h4>
                <p className="text-gray-300 text-sm">Proactive health screenings and vaccinations</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Patient Success Stories</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Rural Mother Saves Child</h4>
                    <p className="text-gray-300 text-sm">MediBot helped identify symptoms of appendicitis in a remote area, leading to life-saving emergency transport.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Elderly Diabetes Management</h4>
                    <p className="text-gray-300 text-sm">Daily AI guidance helped 70-year-old patient reduce HbA1c from 9.2% to 6.8% in 6 months.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Mental Health Recovery</h4>
                    <p className="text-gray-300 text-sm">24/7 AI support helped young adult overcome anxiety and depression during pandemic isolation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Impact Metrics</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-lg p-4">
                  <div className="text-3xl font-bold text-red-400 mb-1">12,000+</div>
                  <div className="text-gray-300 text-sm">Emergency Situations Handled</div>
                </div>
                <div className="text-center bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-lg p-4">
                  <div className="text-3xl font-bold text-orange-400 mb-1">98%</div>
                  <div className="text-gray-300 text-sm">User Satisfaction Rate</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-400 mb-1">2.5M+</div>
                  <div className="text-gray-300 text-sm">Lives Touched</div>
                </div>
                <div className="text-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-400 mb-1">45%</div>
                  <div className="text-gray-300 text-sm">Faster Diagnosis</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">$850M+</div>
                <div className="text-gray-300">Healthcare Savings Generated</div>
                <div className="text-gray-400 text-xs mt-2">Through early detection and preventive care</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ImplementationSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Implementation Roadmap</h2>
          <p className="text-2xl text-gray-300">Structured 12-week development cycle from concept to deployment</p>
        </div>
        
        <div className="space-y-8">
          <div className="grid lg:grid-cols-6 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">1</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Discovery</h3>
              <p className="text-gray-300 text-sm text-center">Requirements analysis and system design</p>
              <div className="text-center mt-3 text-blue-400 text-xs">Weeks 1-2</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">2</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Backend</h3>
              <p className="text-gray-300 text-sm text-center">API development and database setup</p>
              <div className="text-center mt-3 text-green-400 text-xs">Weeks 3-5</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">3</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Web Platform</h3>
              <p className="text-gray-300 text-sm text-center">Responsive website development</p>
              <div className="text-center mt-3 text-purple-400 text-xs">Weeks 6-7</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">4</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Mobile App</h3>
              <p className="text-gray-300 text-sm text-center">React Native application</p>
              <div className="text-center mt-3 text-cyan-400 text-xs">Weeks 8-10</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">5</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">AI Integration</h3>
              <p className="text-gray-300 text-sm text-center">Medical chatbot implementation</p>
              <div className="text-center mt-3 text-yellow-400 text-xs">Weeks 11-12</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">6</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Launch</h3>
              <p className="text-gray-300 text-sm text-center">Testing, deployment & training</p>
              <div className="text-center mt-3 text-red-400 text-xs">Week 13</div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-white mb-8 text-center">Phase Details</h3>
              
              <div className="space-y-6">
                <div className="bg-blue-500/20 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-3">Phase 1: Foundation (Weeks 1-2)</h4>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Client requirements gathering</li>
                    <li>• System architecture design</li>
                    <li>• UI/UX mockups (Figma)</li>
                    <li>• Technology stack finalization</li>
                  </ul>
                </div>
                
                <div className="bg-green-500/20 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-3">Phase 2: Backend (Weeks 3-5)</h4>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Node.js + Express API setup</li>
                    <li>• MongoDB Atlas configuration</li>
                    <li>• JWT authentication system</li>
                    <li>• CRUD operations and testing</li>
                  </ul>
                </div>
                
                <div className="bg-purple-500/20 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-white mb-3">Phase 3: Web Development (Weeks 6-7)</h4>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Next.js frontend development</li>
                    <li>• Responsive UI implementation</li>
                    <li>• API integration and testing</li>
                    <li>• SEO optimization setup</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-white mb-8 text-center">Success Metrics</h3>
              
              <div className="space-y-6">
                <div class="bg-cyan-500/20 rounded-lg p-6">
                  <h4 class="text-xl font-semibold text-white mb-3">Phase 4: Mobile App (Weeks 8-10)</h4>
                  <ul class="text-gray-300 space-y-2">
                    <li>• React Native setup</li>
                    <li>• Cross-platform UI development</li>
                    <li>• Backend API integration</li>
                    <li>• Device testing and optimization</li>
                  </ul>
                </div>
                
                <div class="bg-yellow-500/20 rounded-lg p-6">
                  <h4 class="text-xl font-semibold text-white mb-3">Phase 5: AI Chatbot (Weeks 11-12)</h4>
                  <ul class="text-gray-300 space-y-2">
                    <li>• OpenAI API integration</li>
                    <li>• Medical knowledge base setup</li>
                    <li>• Guardrails implementation</li>
                    <li>• Chat history storage</li>
                  </ul>
                </div>
                
                <div class="bg-red-500/20 rounded-lg p-6">
                  <h4 class="text-xl font-semibold text-white mb-3">Phase 6: Launch (Week 13)</h4>
                  <ul class="text-gray-300 space-y-2">
                    <li>• Comprehensive testing</li>
                    <li>• Security audit</li>
                    <li>• Production deployment</li>
                    <li>• Team training and handover</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DeliverablesSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Complete Solution Deliverables</h2>
          <p className="text-2xl text-gray-300">Everything you need for a successful healthcare technology platform</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Globe className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Web Platform</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Responsive Next.js website</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">SEO optimized pages</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">User dashboard & profiles</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Admin management panel</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Integrated chat interface</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Smartphone className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Mobile Application</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">React Native Android app</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">iOS-ready architecture</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Push notifications</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Offline functionality</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Native device integration</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-6">
              <Bot className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">AI Medical Chatbot</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">OpenAI GPT integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Medical knowledge base</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Safety guardrails</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Chat history tracking</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Personalized responses</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Backend Infrastructure</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Database className="w-8 h-8 text-indigo-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Unified API System</h4>
                </div>
                <ul className="text-gray-300 space-y-2">
                  <li>• Node.js + Express RESTful API</li>
                  <li>• MongoDB Atlas cloud database</li>
                  <li>• Redis caching layer</li>
                  <li>• JWT authentication & authorization</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Shield className="w-8 h-8 text-purple-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Security & Compliance</h4>
                </div>
                <ul className="text-gray-300 space-y-2">
                  <li>• HIPAA compliant data handling</li>
                  <li>• End-to-end encryption</li>
                  <li>• Role-based access control</li>
                  <li>• Automated security monitoring</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="w-8 h-8 text-pink-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Analytics & Reporting</h4>
                </div>
                <ul className="text-gray-300 space-y-2">
                  <li>• Real-time user analytics</li>
                  <li>• Health trend reporting</li>
                  <li>• Business intelligence dashboard</li>
                  <li>• Custom report generation</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Support & Maintenance</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Activity className="w-8 h-8 text-emerald-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Ongoing Support</h4>
                </div>
                <ul className="text-gray-300 space-y-2">
                  <li>• 24/7 system monitoring</li>
                  <li>• Weekly database backups</li>
                  <li>• Security updates & patches</li>
                  <li>• Technical support hotline</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="w-8 h-8 text-teal-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Training & Documentation</h4>
                </div>
                <ul className="text-gray-300 space-y-2">
                  <li>• Comprehensive user manuals</li>
                  <li>• Admin training sessions</li>
                  <li>• Video tutorials library</li>
                  <li>• API documentation portal</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg p-6">
                <div class="flex items-center mb-4">
                  <Zap class="w-8 h-8 text-cyan-400 mr-3" />
                  <h4 class="text-xl font-bold text-white">Performance Optimization</h4>
                </div>
                <ul class="text-gray-300 space-y-2">
                  <li>• Load testing & optimization</li>
                  <li>• CDN integration</li>
                  <li>• Database performance tuning</li>
                  <li>• Scalability planning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FutureSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-cyan-900 to-sky-900 flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-8">Future Expansion Roadmap</h2>
          <p className="text-2xl text-gray-300">Unlimited growth potential with cutting-edge healthcare innovations</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Phase 2: Advanced Features</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Smartphone className="w-8 h-8 text-teal-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">iOS App Launch</h4>
                </div>
                <p className="text-gray-300">Expand to iOS ecosystem using existing React Native codebase</p>
                <div className="text-teal-400 text-sm mt-2">Timeline: +2 weeks</div>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-500/20 to-sky-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Heart className="w-8 h-8 text-cyan-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Telemedicine Integration</h4>
                </div>
                <p className="text-gray-300">Video consultations, appointment booking, and prescription management</p>
                <div className="text-cyan-400 text-sm mt-2">Timeline: +6 weeks</div>
              </div>
              
              <div className="bg-gradient-to-r from-sky-500/20 to-blue-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Globe className="w-8 h-8 text-sky-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Multi-Language Support</h4>
                </div>
                <p className="text-gray-300">AI chatbot supporting 50+ languages for global healthcare access</p>
                <div className="text-sky-400 text-sm mt-2">Timeline: +4 weeks</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Phase 3: Revolutionary Tech</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Activity className="w-8 h-8 text-purple-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Wearables Integration</h4>
                </div>
                <p className="text-gray-300">Connect with Apple Health, Fitbit, Garmin for continuous monitoring</p>
                <div className="text-purple-400 text-sm mt-2">Timeline: +8 weeks</div>
              </div>
              
              <div className="bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Brain className="w-8 h-8 text-pink-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Predictive AI Analytics</h4>
                </div>
                <p className="text-gray-300">Machine learning models predicting health risks and outcomes</p>
                <div className="text-pink-400 text-sm mt-2">Timeline: +12 weeks</div>
              </div>
              
              <div className="bg-gradient-to-r from-rose-500/20 to-red-500/20 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Zap className="w-8 h-8 text-rose-400 mr-3" />
                  <h4 className="text-xl font-bold text-white">Blockchain Health Records</h4>
                </div>
                <p className="text-gray-300">Secure, decentralized patient data management and sharing</p>
                <div className="text-rose-400 text-sm mt-2">Timeline: +16 weeks</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Market Expansion Strategy</h3>
          
          <div className="grid lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">B2C Platform</h4>
              <p className="text-gray-300 text-sm">Direct consumer healthcare services</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">B2B Solutions</h4>
              <p className="text-gray-300 text-sm">White-label AI for healthcare providers</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Global Expansion</h4>
              <p className="text-gray-300 text-sm">International markets and partnerships</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">IPO Readiness</h4>
              <p className="text-gray-300 text-sm">Scale to public company status</p>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">5-Year Vision</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-teal-400 mb-2">$10B+</div>
                <div className="text-gray-300">Company Valuation</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">100M+</div>
                <div className="text-gray-300">Global Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-sky-400 mb-2">50+</div>
                <div className="text-gray-300">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CTASlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-500"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        <div className="mb-12">
          <Bot className="w-24 h-24 text-cyan-400 mx-auto mb-8 animate-bounce" />
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Ready to Transform Healthcare?
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-12 leading-relaxed">
            Join the revolution. Build the future. Save lives with technology.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Rapid Development</h3>
            <p className="text-gray-300">13-week delivery from concept to launch</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Proven ROI</h3>
            <p className="text-gray-300">400%+ return on investment guaranteed</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 transform hover:scale-105 transition-all duration-300">
            <Shield className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Enterprise Security</h3>
            <p className="text-gray-300">HIPAA compliant and battle-tested</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-12 mb-12">
          <h3 className="text-4xl font-bold text-white mb-8">Complete Package Includes:</h3>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="space-y-4">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Web Platform + Mobile App</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">AI Medical Chatbot</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Unified Backend System</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Advanced Analytics Dashboard</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">24/7 Support & Maintenance</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Training & Documentation</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Scalable Cloud Infrastructure</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                <span className="text-gray-300 text-lg">Future Expansion Roadmap</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-2xl text-gray-300 mb-8">Transform your healthcare business today.</p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex justify-center">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-12 py-4 rounded-full text-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Start Your Project
            </button>
            <button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-12 py-4 rounded-full text-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Schedule Demo
            </button>
          </div>
          <p className="text-gray-400 mt-8">One platform. Infinite possibilities. Unlimited healthcare access.</p>
        </div>
      </div>
    </div>
  );

  const renderSlide = () => {
    switch (slides[currentSlide]) {
      case 'hero': return <HeroSlide />;
      case 'problem': return <ProblemSlide />;
      case 'solution': return <SolutionSlide />;
      case 'technology': return <TechnologySlide />;
      case 'bot-workflow': return <BotWorkflowSlide />;
      case 'business-impact': return <BusinessImpactSlide />;
      case 'medical-revolution': return <MedicalRevolutionSlide />;
      case 'helping-people': return <HelpingPeopleSlide />;
      case 'implementation': return <ImplementationSlide />;
      case 'deliverables': return <DeliverablesSlide />;
      case 'future': return <FutureSlide />;
      case 'cta': return <CTASlide />;
      default: return <HeroSlide />;
    }
  };

  return (
    <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {renderSlide()}
      
      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-black/30 backdrop-blur-sm rounded-full px-6 py-3 flex items-center space-x-4">
          <button 
            onClick={prevSlide}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
            disabled={currentSlide === 0}
          >
            <ChevronRight className="w-5 h-5 text-white transform rotate-180" />
          </button>
          
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          
          <button 
            onClick={nextSlide}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
            disabled={currentSlide === slides.length - 1}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
      
      {/* Slide Counter */}
      <div className="fixed top-8 right-8 z-50">
        <div className="bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 text-white">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>
    </div>
  );
}

export default App;