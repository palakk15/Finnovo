/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { 
  Moon, Sun, ArrowLeft, Plus, Newspaper, Bot, 
  TrendingUp, ClipboardList, Target, Lightbulb, 
  LogOut, Menu, X, Send, Check, ChevronRight,
  ArrowUpRight, ArrowDownRight, DollarSign, PieChart,
  Calendar, Briefcase, BarChart3, Settings, User,
  ChevronLeft, LayoutDashboard, ArrowRightLeft, ShoppingBag,
  Users, Zap, FileText, Globe, Sparkles, Search, Bell,
  Eye, MousePointer2, MoreHorizontal, CreditCard, AlertCircle, Info,
  AlertTriangle, CheckCircle2
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, BarChart, Bar, Legend, PieChart as RePieChart, Pie, Cell
} from 'recharts';

type Page = 'splash' | 'landing' | 'auth' | 'home' | 'transaction' | 'news' | 'chatbot' | 'goals' | 'market' | 'summary' | 'insights' | 'all-transactions' | 'explorer' | 'profitability' | 'cashflow' | 'growth' | 'goalseek' | 'compare' | 'financials' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('splash');
  const [isDark, setIsDark] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [authFlipped, setAuthFlipped] = useState(false);
  const [txnType, setTxnType] = useState<'income' | 'expense'>('income');
  const [summaryTab, setSummaryTab] = useState<'monthly' | 'weekly'>('monthly');
  const [toast, setToast] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDashMenuOpen, setIsDashMenuOpen] = useState(false);
  const [isTxnSuccess, setIsTxnSuccess] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Unusual Spending', text: 'Marketing spend is 42% higher than average.', type: 'alert', time: '10m ago' },
    { id: 2, title: 'Goal Achieved', text: 'You hit your monthly revenue target!', type: 'success', time: '2h ago' },
    { id: 3, title: 'New Insight', text: 'We found a way to save ₹4,500/mo.', type: 'info', time: '5h ago' }
  ]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('palak15306@gmail.com');
  const [companyName, setCompanyName] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [domain, setDomain] = useState('E-commerce');
  const domains = ['E-commerce', 'SaaS', 'Retail', 'Manufacturing', 'Services', 'Healthcare', 'Education'];
  const [transactions, setTransactions] = useState([
    { name: 'Apple Store', date: 'Today, 12:45 PM', amt: '-$1,299.00', type: 'exp', icon: <ShoppingBag size={14} /> },
    { name: 'Salary Deposit', date: 'Yesterday, 09:00 AM', amt: '+$8,500.00', type: 'inc', icon: <ArrowUpRight size={14} /> },
    { name: 'Netflix Sub', date: '22 Mar, 02:15 PM', amt: '-$15.99', type: 'exp', icon: <CreditCard size={14} /> }
  ]);

  const [activeGoals, setActiveGoals] = useState([
    { id: 1, name: 'Monthly Revenue Target', target: '₹1,00,000', current: '₹78,200', pct: 78, category: 'Revenue', completed: false, priority: 'High' },
    { id: 2, name: 'Operating Expense Reduction', target: '15%', current: '9.3%', pct: 62, category: 'Efficiency', completed: false, priority: 'Medium' },
    { id: 3, name: 'Customer Acquisition Goal', target: '500 New', current: '310 New', pct: 62, category: 'Growth', completed: false, priority: 'High' },
    { id: 4, name: 'Emergency Fund Savings', target: '₹5,00,000', current: '₹2,25,000', pct: 45, category: 'Security', completed: false, priority: 'Low' }
  ]);

  const profitabilityRadarData = [
    { subject: 'Gross Margin', A: 120, B: 110, fullMark: 150 },
    { subject: 'Net Margin', A: 98, B: 130, fullMark: 150 },
    { subject: 'Op. Efficiency', A: 86, B: 130, fullMark: 150 },
    { subject: 'ROI', A: 99, B: 100, fullMark: 150 },
    { subject: 'Growth', A: 85, B: 90, fullMark: 150 },
    { subject: 'Retention', A: 65, B: 85, fullMark: 150 },
  ];

  const toggleGoalCompletion = (id: number) => {
    setActiveGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
    const goal = activeGoals.find(g => g.id === id);
    if (goal && !goal.completed) {
      showToast(`Goal "${goal.name}" marked as completed! 🏆`);
    }
  };

  // Splash screen timeout
  useEffect(() => {
    if (currentPage === 'splash') {
      const timer = setTimeout(() => setCurrentPage('landing'), 3200);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  // Theme toggle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const navigate = (to: Page) => {
    setCurrentPage(to);
    setIsDrawerOpen(false);
  };

  const handleSendChat = async (text: string) => {
    if (!text.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', text }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are Finnovo AI, a highly sophisticated financial advisor. 
            The user's business domain is ${domain}. 
            Current financial context: 
            - Monthly Profit: $145,280
            - Profit Margin: 26.2%
            - Top Expenses: Inventory (45%), Salaries (28%), Marketing (15%)
            - Recent Transactions: ${JSON.stringify(transactions.map(({ icon, ...rest }) => rest))}
            
            Answer the following question concisely and professionally: ${text}` }]
          }
        ],
        config: {
          systemInstruction: "You are a professional financial advisor. Be concise, insightful, and helpful. Use business terminology appropriate for the user's domain."
        }
      });

      const reply = response.text || "I'm sorry, I couldn't process that request. Please try again.";
      setChatMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setChatMessages(prev => [...prev, { role: 'ai', text: "I'm having trouble connecting to my intelligence core. Please check your connection or try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggingIn(false);
      setIsAuth(true);
      navigate('home');
    }, 1500);
  };

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Login Transition Overlay */}
      <AnimatePresence>
        {isLoggingIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--accent)] z-[1000] flex items-center justify-center flex-col"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mb-6"
            />
            <div className="text-white text-2xl font-bold tracking-widest editorial-h1">Preparing Dashboard...</div>
            <div className="text-white/70 text-sm mt-2">Loading {companyName || 'your'} data</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ y: 80, x: '-50%', opacity: 0 }}
            animate={{ y: 0, x: '-50%', opacity: 1 }}
            exit={{ y: 80, x: '-50%', opacity: 0 }}
            className="fixed bottom-6 left-1/2 bg-[var(--text)] text-[var(--bg)] px-6 py-3 rounded-full text-sm font-semibold z-[999] whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentPage === 'splash' && (
          <motion.div 
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page active bg-[var(--bg)] items-center justify-center z-[100]"
          >
            <div className="absolute inset-0 overflow-hidden">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="splash-ring" style={{ width: 200 + i * 180, height: 200 + i * 180, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animationDelay: `${(i - 1) * 0.6}s` }} />
              ))}
              {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="s-dot" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s`, animationDuration: `${3 + Math.random() * 3}s`, opacity: Math.random() * 0.5 + 0.2 }} />
              ))}
            </div>
            <div className="relative z-10 text-center">
              <div className="editorial-h1 text-7xl tracking-widest mb-2">F<span className="text-[var(--accent)]">i</span>nnovo</div>
              <div className="editorial-serif italic text-lg text-[var(--text2)] tracking-widest mb-10">your wealth, refined.</div>
              <div className="w-40 h-0.5 bg-[var(--accent3)] rounded-full mx-auto mb-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.2, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]"
                />
              </div>
              <div className="text-[11px] tracking-[3px] text-[var(--text3)] uppercase">Initialising your financial universe</div>
            </div>
          </motion.div>
        )}

        {currentPage === 'landing' && (
          <motion.div 
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)] overflow-y-auto"
          >
            <nav className="sticky top-0 z-50 flex items-center justify-between px-10 py-5 bg-[var(--bg)] border-b border-[var(--border)] backdrop-blur-xl">
              <div className="editorial-h1 text-3xl tracking-widest">F<span className="text-[var(--accent)]">i</span>nnovo</div>
              <div className="flex gap-3 items-center">
                <button className="px-5 py-2 border border-[var(--border)] rounded-full text-xs font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors" onClick={() => navigate('auth')}>Log In</button>
                <button className="px-5 py-2 bg-[var(--text)] text-[var(--bg)] rounded-full text-xs font-semibold hover:bg-[var(--accent)] transition-colors" onClick={() => { setAuthFlipped(true); navigate('auth'); }}>Sign Up</button>
              </div>
            </nav>

            <div className="flex-1">
              <div className="min-h-[85vh] flex flex-col items-center justify-center text-center px-10 py-15 relative overflow-hidden">
                <div className="absolute w-[500px] h-[500px] bg-[var(--accent2)] rounded-full blur-[80px] opacity-35 -top-25 -right-25 animate-[shapeFloat_8s_ease-in-out_infinite]" />
                <div className="absolute w-[400px] h-[400px] bg-[var(--blue-bg)] rounded-full blur-[80px] opacity-35 -bottom-20 -left-20 animate-[shapeFloat_10s_ease-in-out_infinite_reverse]" />
                
                <div className="inline-flex items-center gap-2 bg-[var(--accent3)] border border-[var(--accent2)] rounded-full px-4 py-1.5 text-[12px] font-medium tracking-widest uppercase text-[var(--accent)] mb-7">
                  <span className="text-[8px]">◆</span> Smart Finance for Modern Businesses
                </div>
                <h1 className="editorial-h1 text-5xl md:text-8xl mb-6">Money clarity,<br /><em className="italic text-[var(--accent)]">finally yours.</em></h1>
                <p className="text-lg text-[var(--text2)] max-w-lg leading-relaxed mx-auto mb-12">Finnovo brings intelligence to your finances — track spending, forecast growth, and make decisions with confidence.</p>

                <div className="flex gap-4 justify-center flex-wrap mb-18">
                  <button className="px-9 py-4 bg-[var(--text)] text-[var(--bg)] rounded-full text-base font-semibold shadow-lg hover:bg-[var(--accent)] hover:-translate-y-0.5 transition-all" onClick={() => navigate('auth')}>Start for Free →</button>
                  <button className="px-9 py-4 border border-[var(--border)] rounded-full text-base font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('auth')}>View Demo</button>
                </div>

                <div className="flex items-center gap-10 flex-wrap justify-center p-10 bg-[var(--surface)] border border-[var(--border)] rounded-[18px] shadow-sm">
                  {[
                    { val: '12K+', label: 'Active Businesses' },
                    { val: '₹4.2Cr', label: 'Tracked Monthly' },
                    { val: '98.4%', label: 'Accuracy Rate' },
                    { val: '4.9 ★', label: 'User Rating' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-10">
                      <div className="text-center">
                        <span className="editorial-h1 text-4xl text-[var(--accent)] block">{item.val}</span>
                        <span className="text-[12px] text-[var(--text3)] tracking-widest uppercase mt-1">{item.label}</span>
                      </div>
                      {i < 3 && <div className="w-px h-12 bg-[var(--border)] hidden md:block" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'auth' && (
          <motion.div 
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page active bg-[var(--bg)] items-center justify-center"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
              <div className="ai-grid-bg" style={{ backgroundImage: 'radial-gradient(var(--accent) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>
            <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[var(--accent)] opacity-[0.03] blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[var(--blue)] opacity-[0.03] blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
            <button className="absolute top-5 left-5 z-10 flex items-center gap-2 text-xs text-[var(--text3)] bg-[var(--surface)] border border-[var(--border)] rounded-full px-4 py-2 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all" onClick={() => navigate('landing')}>
              <ArrowLeft size={14} /> Back
            </button>

            <div className="w-[480px] max-w-[95vw] perspective-[1200px] relative z-10">
              <div className={`auth-flipper ${authFlipped ? 'flipped' : ''}`}>
                {/* Login */}
                <div className="auth-face front bg-[var(--surface)] border border-[var(--border)] rounded-[18px] p-11 shadow-xl overflow-hidden">
                  <div className="editorial-h1 text-2xl tracking-widest mb-1">F<span className="text-[var(--accent)]">i</span>nnovo</div>
                  <div className="text-xs text-[var(--text3)] mb-8">Welcome back to clarity</div>
                  <h2 className="editorial-h1 text-3xl mb-7">Sign in</h2>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Business Domain</label>
                      <select 
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all outline-none"
                      >
                        {domains.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Company Name</label>
                      <input 
                        type="text" 
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" 
                        placeholder="Acme Corp" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="you@company.com" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Password</label>
                      <input type="password" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="••••••••" />
                    </div>
                    <button className="w-full py-3.5 bg-[var(--text)] text-[var(--bg)] rounded-lg text-sm font-semibold hover:bg-[var(--accent)] transition-all mt-2" onClick={handleLogin}>Sign In →</button>
                  </div>
                  <p className="text-center mt-5 text-sm text-[var(--text3)]">No account? <button className="text-[var(--accent)] font-semibold hover:underline" onClick={() => setAuthFlipped(true)}>Create one</button></p>
                </div>

                {/* Signup */}
                <div className="auth-face back bg-[var(--surface)] border border-[var(--border)] rounded-[18px] p-11 shadow-xl overflow-hidden">
                  <div className="editorial-h1 text-2xl tracking-widest mb-1">F<span className="text-[var(--accent)]">i</span>nnovo</div>
                  <div className="text-xs text-[var(--text3)] mb-8">Start your financial clarity journey</div>
                  <h2 className="editorial-h1 text-3xl mb-7">Create account</h2>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Company Name</label>
                      <input 
                        type="text" 
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" 
                        placeholder="Acme Corp" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Business Domain</label>
                      <select 
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all outline-none"
                      >
                        {domains.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">First Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="Ravi" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="Mehta" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Business Email</label>
                      <input type="email" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="you@company.com" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Password</label>
                      <input type="password" className="w-full px-4 py-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all" placeholder="Minimum 8 characters" />
                    </div>
                    <button className="w-full py-3.5 bg-[var(--text)] text-[var(--bg)] rounded-lg text-sm font-semibold hover:bg-[var(--accent)] transition-all mt-2" onClick={handleLogin}>Create Account →</button>
                  </div>
                  <p className="text-center mt-5 text-sm text-[var(--text3)]">Already have an account? <button className="text-[var(--accent)] font-semibold hover:underline" onClick={() => setAuthFlipped(false)}>Sign in</button></p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page active"
            id="home"
          >
            {/* Side Panel Overlay */}
            <AnimatePresence>
              {isSidePanelOpen && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[999]"
                    onClick={() => setIsSidePanelOpen(false)}
                  />
                  <motion.div 
                    initial={{ x: -300 }}
                    animate={{ x: 0 }}
                    exit={{ x: -300 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="side-panel glass-panel p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-10">
                      <div className="editorial-h1 text-3xl tracking-widest">F<span className="text-[var(--accent)]">i</span>nnovo</div>
                      <button className="p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsSidePanelOpen(false)}>
                        <X size={20} />
                      </button>
                    </div>

                    <nav className="flex-1 space-y-2">
                      <div className="text-[10px] font-bold tracking-[2px] uppercase text-[var(--text3)] mb-4">Navigation</div>
                      {[
                        { id: 'home', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
                        { id: 'transaction', label: 'Transactions', icon: <ArrowRightLeft size={18} /> },
                        { id: 'chatbot', label: 'Finnovo AI', icon: <Sparkles size={18} /> },
                        { id: 'market', label: 'Market Analysis', icon: <BarChart3 size={18} /> },
                        { id: 'summary', label: 'Summary Report', icon: <FileText size={18} /> },
                        { id: 'insights', label: 'Insights', icon: <Zap size={18} /> },
                        { id: 'goals', label: 'Goals', icon: <Target size={18} /> },
                        { id: 'news', label: 'News Feed', icon: <Globe size={18} /> },
                      ].map(item => (
                        <div 
                          key={item.id} 
                          className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${currentPage === item.id ? 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/20' : 'hover:bg-white/10 text-[var(--text2)]'}`}
                          onClick={() => navigate(item.id as Page)}
                        >
                          {item.icon}
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                      ))}

                      <div className="pt-6">
                        <div 
                          className="flex items-center justify-between p-3 rounded-xl cursor-pointer hover:bg-white/10 text-[var(--text2)] transition-all"
                          onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                        >
                          <div className="flex items-center gap-3">
                            <PieChart size={18} />
                            <span className="text-sm font-medium">Financial Explorer</span>
                          </div>
                          <ChevronRight size={16} className={`transition-transform ${isExplorerOpen ? 'rotate-90' : ''}`} />
                        </div>
                        
                        <AnimatePresence>
                          {isExplorerOpen && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-10 space-y-1 mt-1"
                            >
                              {[
                                { label: 'Explorer Graph', id: 'explorer' },
                                { label: 'Profitability', id: 'profitability' },
                                { label: 'Cash Flow', id: 'cashflow' },
                                { label: 'Growth Trends', id: 'growth' },
                                { label: 'Goal Seek', id: 'goalseek' },
                                { label: 'Compare', id: 'compare' },
                                { label: 'Financials', id: 'financials' }
                              ].map(sub => (
                                <div key={sub.id} className="py-2 text-xs text-[var(--text3)] hover:text-[var(--accent)] cursor-pointer transition-colors" onClick={() => { navigate(sub.id as Page); setIsSidePanelOpen(false); }}>
                                  {sub.label}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </nav>

                    <div className="pt-6 border-t border-white/10">
                      <div className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-red-500/10 text-red-500 transition-all" onClick={() => { setIsAuth(false); navigate('auth'); }}>
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Logout</span>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Desktop Sidebar (Optional, keeping it but adding hamburger to topbar) */}
            <aside className="dash-sidebar hidden lg:flex">
              <div className="dash-logo">
                <div className="dash-logo-text">FINN<span>OVO</span></div>
                <div className="dash-collapse-btn"><ChevronLeft size={16} /></div>
              </div>

              <nav className="dash-nav">
                <div className="dash-nav-label">Main Menu</div>
                <div className="dash-nav-item active" onClick={() => navigate('home')}>
                  <div className="dash-nav-icon"><LayoutDashboard size={16} /></div>
                  Dashboard
                </div>
                <div className="dash-nav-item" onClick={() => navigate('transaction')}>
                  <div className="dash-nav-icon"><ArrowRightLeft size={16} /></div>
                  Transactions
                </div>
                <div className="dash-nav-item" onClick={() => navigate('market')}>
                  <div className="dash-nav-icon"><ShoppingBag size={16} /></div>
                  Products
                </div>
                <div className="dash-nav-item">
                  <div className="dash-nav-icon"><Users size={16} /></div>
                  Customers
                </div>

                <div className="dash-nav-label" style={{ marginTop: '15px' }}>Intelligence</div>
                <div className="dash-nav-item" onClick={() => navigate('insights')}>
                  <div className="dash-nav-icon"><Zap size={16} /></div>
                  Insights
                  <div className="dash-nav-badge">New</div>
                </div>
                <div className="dash-nav-item" onClick={() => navigate('summary')}>
                  <div className="dash-nav-icon"><FileText size={16} /></div>
                  Summary
                </div>
                <div className="dash-nav-item" onClick={() => navigate('market')}>
                  <div className="dash-nav-icon"><BarChart3 size={16} /></div>
                  Market
                </div>
                <div className="dash-nav-item" onClick={() => navigate('goals')}>
                  <div className="dash-nav-icon"><Target size={16} /></div>
                  Goals
                </div>
                <div className="dash-nav-item" onClick={() => navigate('news')}>
                  <div className="dash-nav-icon"><Globe size={16} /></div>
                  News
                </div>
                <div className="dash-nav-item" onClick={() => navigate('chatbot')}>
                  <div className="dash-nav-icon"><Sparkles size={16} /></div>
                  Finnovo AI
                </div>
              </nav>

              <div className="dash-upgrade">
                <div className="dash-upgrade-title">Finnovo Pro</div>
                <div className="dash-upgrade-sub">Get advanced AI insights and unlimited goals.</div>
                <div className="dash-upgrade-btn">Upgrade Now</div>
              </div>

              <div className="dash-settings">
                <div className="dash-settings-item">
                  <div className="dash-nav-icon"><Settings size={14} /></div>
                  Settings
                </div>
                <div className="dash-settings-item" onClick={() => { setIsAuth(false); navigate('auth'); }}>
                  <div className="dash-nav-icon"><LogOut size={14} /></div>
                  Logout
                </div>
              </div>
            </aside>

            {/* Main Panel */}
            <main className="dash-main">
              {/* Topbar */}
              <header className="dash-topbar">
                <div className="dash-topbar-left flex items-center gap-4">
                  <button className="p-2 hover:bg-[var(--bg2)] rounded-lg transition-colors" onClick={() => setIsSidePanelOpen(true)}>
                    <Menu size={20} />
                  </button>
                  <div>
                    <div className="dash-topbar-title">Dashboard</div>
                    <div className="dash-topbar-sub">Welcome back, {userEmail.split('@')[0]}</div>
                  </div>
                </div>

                <div className="dash-topbar-right">
                  <div className="dash-search" onClick={() => setIsSearchOpen(true)}>
                    <Search size={14} />
                    Search something...
                    <kbd>⌘K</kbd>
                  </div>

                  <div className="dash-icon-btn" onClick={() => setIsDark(!isDark)}>
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  </div>

                  <div className="dash-icon-btn relative" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                    <Bell size={16} />
                    {notifications.length > 0 && <div className="notif-dot"></div>}
                    
                    <AnimatePresence>
                      {isNotifOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-3 w-80 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl z-[1002] overflow-hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="p-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--bg2)]/50">
                            <div className="text-sm font-bold">Notifications</div>
                            <div className="text-[10px] font-bold text-[var(--accent)] cursor-pointer hover:underline" onClick={() => setNotifications([])}>Clear All</div>
                          </div>
                          <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length > 0 ? (
                              notifications.map(notif => (
                                <div key={notif.id} className="p-4 border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg2)] transition-colors cursor-pointer group">
                                  <div className="flex gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                                      notif.type === 'alert' ? 'bg-red-500/10 text-red-500' : 
                                      notif.type === 'success' ? 'bg-green-500/10 text-green-500' : 
                                      'bg-blue-500/10 text-blue-500'
                                    }`}>
                                      {notif.type === 'alert' ? <AlertCircle size={14} /> : 
                                       notif.type === 'success' ? <Check size={14} /> : 
                                       <Info size={14} />}
                                    </div>
                                    <div className="flex-1">
                                      <div className="flex items-center justify-between mb-0.5">
                                        <div className="text-xs font-bold group-hover:text-[var(--accent)] transition-colors">{notif.title}</div>
                                        <div className="text-[10px] text-[var(--text3)]">{notif.time}</div>
                                      </div>
                                      <div className="text-[11px] text-[var(--text2)] leading-relaxed">{notif.text}</div>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="p-10 text-center">
                                <div className="w-12 h-12 bg-[var(--bg2)] rounded-full flex items-center justify-center mx-auto mb-3 text-[var(--text3)]">
                                  <Bell size={20} />
                                </div>
                                <div className="text-xs font-bold text-[var(--text2)]">No new notifications</div>
                                <div className="text-[10px] text-[var(--text3)] mt-1">We'll let you know when something happens.</div>
                              </div>
                            )}
                          </div>
                          {notifications.length > 0 && (
                            <div className="p-3 text-center border-t border-[var(--border)]">
                              <div className="text-[10px] font-bold text-[var(--text3)] uppercase tracking-widest hover:text-[var(--text)] cursor-pointer transition-colors">View All Activity</div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="relative">
                    <div className="dash-avatar cursor-pointer" onClick={() => setIsProfileOpen(!isProfileOpen)}>P</div>
                    <AnimatePresence>
                      {isProfileOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-48 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-xl z-[1001] p-2"
                        >
                          <div className="p-3 border-b border-[var(--border)] mb-1">
                            <div className="text-sm font-bold">{userEmail.split('@')[0]}</div>
                            <div className="text-[10px] text-[var(--text3)]">{userEmail}</div>
                          </div>
                          {[
                            { label: 'My Profile', icon: <User size={14} />, id: 'profile' },
                            { label: 'Account Settings', icon: <Settings size={14} /> },
                            { label: 'Billing & Plans', icon: <CreditCard size={14} /> },
                            { label: 'Security', icon: <Zap size={14} /> },
                          ].map(item => (
                            <div key={item.label} className="flex items-center gap-2 p-2 text-xs hover:bg-[var(--bg2)] rounded-lg cursor-pointer transition-colors" onClick={() => item.id && navigate(item.id as Page)}>
                              {item.icon}
                              {item.label}
                            </div>
                          ))}
                          <div className="flex items-center gap-2 p-2 text-xs text-red-500 hover:bg-red-500/10 rounded-lg cursor-pointer transition-colors mt-1" onClick={() => { setIsAuth(false); navigate('auth'); }}>
                            <LogOut size={14} />
                            Logout
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </header>

              {/* Content Area */}
              <div className="dash-content" style={{ overflowY: 'auto' }}>
                {/* Header bar */}
                <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
                  <div className="relative">
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-sm font-semibold hover:border-[var(--accent)] transition-all"
                      onClick={() => setIsDashMenuOpen(!isDashMenuOpen)}
                    >
                      <BarChart3 size={16} className="text-[var(--accent)]" />
                      Financial Explorer
                      <ChevronRight size={14} className={`transition-transform ${isDashMenuOpen ? 'rotate-90' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isDashMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 mt-2 w-56 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-xl z-[1001] p-2"
                        >
                          {[
                            { label: 'Explorer Graph', id: 'explorer' },
                            { label: 'Profitability', id: 'profitability' },
                            { label: 'Cash Flow', id: 'cashflow' },
                            { label: 'Growth Trends', id: 'growth' },
                            { label: 'Goal Seek', id: 'goalseek' },
                            { label: 'Compare', id: 'compare' },
                            { label: 'Financials', id: 'financials' }
                          ].map(item => (
                            <div
                              key={item.id}
                              className="p-2.5 text-xs hover:bg-[var(--bg2)] rounded-lg cursor-pointer transition-colors font-medium"
                              onClick={() => { navigate(item.id as Page); setIsDashMenuOpen(false); }}
                            >
                              {item.label}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
                    <div className="text-[10px] tracking-[2px] uppercase text-[var(--text3)] font-bold">Live · March 2026</div>
                  </div>
                </div>

                {/* ── ROW 1: 6 KPI CARDS ── */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
                  {[
                    { label: 'Total Revenue', val: '₹6.4L', delta: '+12.3%', up: true, icon: <TrendingUp size={14} />, cls: 'i-blue', color: 'var(--blue)' },
                    { label: 'Net Profit', val: '₹2.6L', delta: '+18.7%', up: true, icon: <DollarSign size={14} />, cls: 'i-green', color: 'var(--green)' },
                    { label: 'Total Expenses', val: '₹3.8L', delta: '+4.2%', up: false, icon: <ShoppingBag size={14} />, cls: 'i-red', color: 'var(--red)' },
                    { label: 'Total Orders', val: '1,205', delta: '+18.2%', up: true, icon: <Briefcase size={14} />, cls: 'i-gold', color: 'var(--accent)' },
                    { label: 'Customers', val: '23.6K', delta: '+12.6%', up: true, icon: <Users size={14} />, cls: 'i-green', color: 'var(--green)' },
                    { label: 'Profit Margin', val: '40.6%', delta: '+5.1%', up: true, icon: <PieChart size={14} />, cls: 'i-blue', color: 'var(--blue)' },
                  ].map((k, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="kpi-card">
                      <div className="kpi-top">
                        <div className="kpi-label">{k.label}</div>
                        <div className={`kpi-icon ${k.cls}`} style={{ color: k.color }}>{k.icon}</div>
                      </div>
                      <div className="kpi-value" style={{ fontSize: '22px' }}>{k.val}</div>
                      <div className="kpi-footer">
                        <span className={k.up ? 'badge-up' : 'badge-dn'}>{k.delta} {k.up ? '↑' : '↓'}</span>
                        vs last mo
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* ── ROW 2: Revenue/Expense Area Chart + P&L Donut ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
                  {/* Area Chart — 2/3 width */}
                  <div className="lg:col-span-2 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <div>
                        <div className="font-bold text-sm">Revenue vs Expenses</div>
                        <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mt-0.5">6-month trend · Oct 2025 – Mar 2026</div>
                      </div>
                      <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] inline-block" />Revenue</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--red)] inline-block" />Expenses</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--green)] inline-block" />Profit</span>
                      </div>
                    </div>
                    <div style={{ height: 200 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { m: 'Oct', r: 420000, e: 310000, p: 110000 },
                          { m: 'Nov', r: 480000, e: 340000, p: 140000 },
                          { m: 'Dec', r: 610000, e: 390000, p: 220000 },
                          { m: 'Jan', r: 520000, e: 350000, p: 170000 },
                          { m: 'Feb', r: 570000, e: 360000, p: 210000 },
                          { m: 'Mar', r: 640000, e: 380000, p: 260000 },
                        ]} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} /><stop offset="95%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient>
                            <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--red)" stopOpacity={0.2} /><stop offset="95%" stopColor="var(--red)" stopOpacity={0} /></linearGradient>
                            <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--green)" stopOpacity={0.3} /><stop offset="95%" stopColor="var(--green)" stopOpacity={0} /></linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="m" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tickFormatter={(v: number) => `₹${v/1000}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(v: number) => [`₹${(v/1000).toFixed(0)}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '11px' }} />
                          <Area type="monotone" dataKey="r" stroke="var(--accent)" strokeWidth={2.5} fill="url(#gR)" />
                          <Area type="monotone" dataKey="e" stroke="var(--red)" strokeWidth={2} fill="url(#gE)" />
                          <Area type="monotone" dataKey="p" stroke="var(--green)" strokeWidth={2} fill="url(#gP)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* P&L Donut — 1/3 width */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 flex flex-col">
                    <div className="font-bold text-sm mb-1">P&L Breakdown</div>
                    <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-3">March 2026</div>
                    <div style={{ height: 150 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                          <Pie data={[
                            { name: 'Gross Profit', value: 260000, color: 'var(--green)' },
                            { name: 'OPEX', value: 120000, color: 'var(--red)' },
                            { name: 'Tax & Others', value: 40000, color: 'var(--gold)' },
                          ]} cx="50%" cy="50%" innerRadius={40} outerRadius={68} paddingAngle={3} dataKey="value">
                            {[{ color: 'var(--green)' }, { color: 'var(--red)' }, { color: 'var(--gold)' }].map((c, i) => <Cell key={i} fill={c.color} />)}
                          </Pie>
                          <Tooltip formatter={(v: number) => [`₹${(v/1000).toFixed(0)}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '10px', fontSize: '11px' }} />
                        </RePieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2 mt-2">
                      {[
                        { label: 'Gross Profit', val: '₹2.6L', color: 'var(--green)' },
                        { label: 'OPEX', val: '₹1.2L', color: 'var(--red)' },
                        { label: 'Tax & Others', val: '₹40K', color: 'var(--gold)' },
                      ].map((r, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px]">
                          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm inline-block" style={{ backgroundColor: r.color }} />{r.label}</span>
                          <span className="font-bold">{r.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── ROW 3: Income/Expense Bars + Cash Flow Sparklines ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
                  {/* Monthly Income vs Expense Bar */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-bold text-sm">Income vs Expense</div>
                        <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mt-0.5">Monthly comparison</div>
                      </div>
                      <div className="flex gap-3 text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-[var(--accent)] inline-block" />Income</span>
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-[var(--red)] inline-block opacity-70" />Expense</span>
                      </div>
                    </div>
                    <div style={{ height: 180 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { m: 'Oct', inc: 420, exp: 310 },
                          { m: 'Nov', inc: 480, exp: 340 },
                          { m: 'Dec', inc: 610, exp: 390 },
                          { m: 'Jan', inc: 520, exp: 350 },
                          { m: 'Feb', inc: 570, exp: 360 },
                          { m: 'Mar', inc: 640, exp: 380 },
                        ]} barGap={3}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                          <XAxis dataKey="m" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tickFormatter={(v: number) => `₹${v}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(v: number) => [`₹${v}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '11px' }} />
                          <Bar dataKey="inc" fill="var(--accent)" radius={[5, 5, 0, 0]} />
                          <Bar dataKey="exp" fill="var(--red)" radius={[5, 5, 0, 0]} opacity={0.7} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Expense Category Breakdown */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="font-bold text-sm mb-1">Expense Categories</div>
                    <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-4">Where money is going · Mar 2026</div>
                    <div className="space-y-3">
                      {[
                        { label: 'Inventory', pct: 45, amt: '₹1.71L', color: 'var(--accent)', over: true },
                        { label: 'Salaries', pct: 20, amt: '₹76K', color: 'var(--blue)', over: false },
                        { label: 'Marketing', pct: 22, amt: '₹83.6K', color: 'var(--green)', over: true },
                        { label: 'Utilities', pct: 8, amt: '₹30.4K', color: 'var(--gold)', over: true },
                        { label: 'Other', pct: 5, amt: '₹19K', color: 'var(--text3)', over: false },
                      ].map((e, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center text-[11px] mb-1">
                            <span className="font-bold flex items-center gap-2">
                              <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: e.color, display: 'inline-block' }} />
                              {e.label}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-[var(--text3)]">{e.amt}</span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${e.over ? 'bg-[var(--red-bg)] text-[var(--red)]' : 'bg-[var(--green-bg)] text-[var(--green)]'}`}>{e.pct}%</span>
                            </div>
                          </div>
                          <div className="h-2 bg-[var(--bg2)] rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${e.pct}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} className="h-full rounded-full" style={{ backgroundColor: e.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── ROW 4: Net Profit Trend + Cash Flow Weekly ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
                  {/* Net Profit trend full */}
                  <div className="lg:col-span-2 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                      <div>
                        <div className="font-bold text-sm">Net Profit Over Time</div>
                        <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mt-0.5">Cumulative growth trajectory</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-xl" style={{ fontFamily: 'Cormorant Garamond, serif' }}>₹2,60,000</div>
                        <div className="text-[10px] text-[var(--green)] font-bold">↑ 18.7% vs last month</div>
                      </div>
                    </div>
                    <div style={{ height: 160 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { m: 'Oct', p: 110000 }, { m: 'Nov', p: 140000 }, { m: 'Dec', p: 220000 },
                          { m: 'Jan', p: 170000 }, { m: 'Feb', p: 210000 }, { m: 'Mar', p: 260000 },
                        ]} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gNP" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="m" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tickFormatter={(v: number) => `₹${v/1000}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(v: number) => [`₹${(v/1000).toFixed(0)}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '11px' }} />
                          <Area type="monotone" dataKey="p" stroke="var(--accent)" strokeWidth={3} fill="url(#gNP)" dot={{ fill: 'var(--accent)', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Weekly Cash Flow */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="font-bold text-sm mb-1">Cash Flow</div>
                    <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-3">Weekly · March 2026</div>
                    <div style={{ height: 160 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { w: 'W1', in: 160, out: 95 }, { w: 'W2', in: 140, out: 110 },
                          { w: 'W3', in: 190, out: 88 }, { w: 'W4', in: 150, out: 87 },
                        ]} barGap={2}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                          <XAxis dataKey="w" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tickFormatter={(v: number) => `₹${v}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(v: number) => [`₹${v}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '11px' }} />
                          <Bar dataKey="in" fill="var(--green)" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="out" fill="var(--red)" radius={[4, 4, 0, 0]} opacity={0.7} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 text-[9px] font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-[var(--green)] inline-block" />Inflow</span>
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-[var(--red)] inline-block opacity-70" />Outflow</span>
                    </div>
                  </div>
                </div>

                {/* ── ROW 5: AI Insights strip ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                  {[
                    { icon: '📈', bg: 'var(--green-bg)', border: 'var(--green)', title: 'Revenue up 12.3%', body: 'Fastest monthly pace in 6 months. Inventory turnover improved 8%.', color: 'var(--green)' },
                    { icon: '⚠️', bg: '#fef9c3', border: 'var(--gold)', title: 'Marketing spike', body: 'Spend jumped 42% on Wed — 2.4σ above baseline. Review ad campaigns.', color: 'var(--gold)' },
                    { icon: '💡', bg: 'var(--accent3)', border: 'var(--accent2)', title: 'Best cash ratio', body: 'Week 3 inflow/outflow = 2.16×. Schedule bulk orders mid-week.', color: 'var(--accent)' },
                    { icon: '🔻', bg: 'var(--red-bg)', border: 'var(--red)', title: 'Utility creep', body: 'Costs up 11% since Jan, above seasonal norms. Audit subscriptions.', color: 'var(--red)' },
                  ].map((ins, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="p-4 rounded-2xl border" style={{ backgroundColor: ins.bg, borderColor: `${ins.border}40` }}>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-lg">{ins.icon}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: ins.color }}>{ins.title}</span>
                      </div>
                      <p className="text-[10px] text-[var(--text2)] leading-relaxed">{ins.body}</p>
                    </motion.div>
                  ))}
                </div>

                {/* ── ROW 6: Recent Transactions + Goals Progress ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
                  {/* Transactions */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="font-bold text-sm">Recent Transactions</div>
                      <button className="text-[10px] font-bold text-[var(--accent)] hover:underline uppercase tracking-widest" onClick={() => navigate('all-transactions')}>View All →</button>
                    </div>
                    <div className="space-y-2">
                      {transactions.slice(0, 5).map((t, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-[var(--bg2)] rounded-xl hover:bg-[var(--border)] transition-colors">
                          <div className={`tw-icon ${t.type}`}>{t.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="tw-name truncate">{t.name}</div>
                            <div className="tw-date">{t.date}</div>
                          </div>
                          <div className={`tw-amt ${t.type === 'inc' ? 'pos' : 'neg'} text-sm font-bold`}>{t.amt}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Goals progress */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="font-bold text-sm">Financial Goals</div>
                      <button className="text-[10px] font-bold text-[var(--accent)] hover:underline uppercase tracking-widest" onClick={() => navigate('goals')}>Manage →</button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: 'Annual Revenue Target', current: 52, target: '₹70L', color: 'var(--accent)' },
                        { label: 'Emergency Fund', current: 78, target: '₹5L', color: 'var(--green)' },
                        { label: 'Marketing Budget', current: 35, target: '₹8L', color: 'var(--blue)' },
                        { label: 'Debt Clearance', current: 60, target: '₹2L', color: 'var(--gold)' },
                      ].map((g, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-[11px] font-bold mb-1.5">
                            <span>{g.label}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[var(--text3)] font-normal">{g.target}</span>
                              <span style={{ color: g.color }}>{g.current}%</span>
                            </div>
                          </div>
                          <div className="h-2.5 bg-[var(--bg2)] rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${g.current}%` }} transition={{ duration: 0.9, delay: 0.2 + i * 0.1 }} className="h-full rounded-full" style={{ backgroundColor: g.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-[var(--bg2)] rounded-xl flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-[var(--green)] shrink-0" />
                      <span className="text-[10px] text-[var(--text2)]">Emergency Fund on track — projected completion in <strong>Aug 2026</strong>.</span>
                    </div>
                  </div>
                </div>

                {/* ── ROW 7: Finnovo AI Banner ── */}
                <div className="ai-widget mb-6">
                  <div className="ai-widget-title">Finnovo AI — Your Financial Co-pilot</div>
                  <div className="ai-widget-sub">Revenue is up 12.3% but your marketing efficiency dropped. Ask AI for a reallocation strategy tailored to your Q2 2026 goals.</div>
                  <div className="ai-widget-row">
                    <div className="ai-orb"><Sparkles size={20} color="white" /></div>
                    <div className="ai-widget-btn" onClick={() => navigate('chatbot')}>Ask Finnovo AI</div>
                    <div className="ai-widget-btn" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.25)', marginLeft: '8px' }} onClick={() => navigate('insights')}>View Insights</div>
                  </div>
                </div>

              </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="bottom-nav">
              <div className={`bn-item ${currentPage === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}>
                <div className="bn-icon"><LayoutDashboard size={20} color={currentPage === 'home' ? 'var(--accent)' : 'var(--text3)'} /></div>
                <div className="bn-label">Home</div>
              </div>
              <div className={`bn-item ${currentPage === 'transaction' ? 'active' : ''}`} onClick={() => navigate('transaction')}>
                <div className="bn-icon"><ArrowRightLeft size={20} color={currentPage === 'transaction' ? 'var(--accent)' : 'var(--text3)'} /></div>
                <div className="bn-label">Trans</div>
              </div>
              <div className={`bn-item ${currentPage === 'chatbot' ? 'active' : ''}`} onClick={() => navigate('chatbot')}>
                <div className="bn-icon"><Sparkles size={20} color={currentPage === 'chatbot' ? 'var(--accent)' : 'var(--text3)'} /></div>
                <div className="bn-label">AI</div>
              </div>
              <div className={`bn-item ${currentPage === 'news' ? 'active' : ''}`} onClick={() => navigate('news')}>
                <div className="bn-icon"><Globe size={20} color={currentPage === 'news' ? 'var(--accent)' : 'var(--text3)'} /></div>
                <div className="bn-label">News</div>
              </div>
              <div className={`bn-item ${currentPage === 'insights' ? 'active' : ''}`} onClick={() => navigate('insights')}>
                <div className="bn-icon"><Zap size={20} color={currentPage === 'insights' ? 'var(--accent)' : 'var(--text3)'} /></div>
                <div className="bn-label">Insights</div>
              </div>
            </nav>
          </motion.div>
        )}

        {currentPage === 'transaction' && (
          <motion.div 
            key="transaction"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)]"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Add Transaction</div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto">
              <div className="glass-panel p-8 rounded-3xl space-y-6">
                <div className="grid grid-cols-2 bg-[var(--bg2)] rounded-lg p-1 mb-6 gap-1">
                  <button className={`py-2.5 text-center rounded-md text-xs font-semibold transition-all ${txnType === 'income' ? 'bg-[var(--green-bg)] text-[var(--green)] shadow-sm' : 'text-[var(--text3)]'}`} onClick={() => setTxnType('income')}>↑ Income</button>
                  <button className={`py-2.5 text-center rounded-md text-xs font-semibold transition-all ${txnType === 'expense' ? 'bg-[var(--red-bg)] text-[var(--red)] shadow-sm' : 'text-[var(--text3)]'}`} onClick={() => setTxnType('expense')}>↓ Expense</button>
                </div>

                <div className="bg-[var(--surface)] border border-[var(--accent2)] rounded-[18px] p-8 text-center mb-5">
                  <div className="flex items-center justify-center">
                    <span className="editorial-serif text-4xl font-bold text-[var(--text3)]">₹</span>
                    <input type="number" className="editorial-serif text-6xl font-bold w-full max-w-[250px] border-none bg-transparent text-center focus:outline-none" placeholder="0.00" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Category</label>
                    <div className="relative">
                      <select className="w-full px-4 py-4 bg-[var(--bg2)] border border-[var(--border)] rounded-xl text-sm focus:border-[var(--accent)] transition-all appearance-none bg-transparent relative z-10">
                        <option value="Sales Revenue">Sales Revenue</option>
                        <option value="Inventory">Inventory</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Rent & Utilities">Rent & Utilities</option>
                        <option value="Salaries">Salaries</option>
                        <option value="Travel">Travel</option>
                        <option value="Software">Software</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ChevronRight size={16} className="rotate-90 text-[var(--text3)]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Date</label>
                      <input type="date" className="w-full px-4 py-4 bg-[var(--bg2)] border border-[var(--border)] rounded-xl text-sm focus:border-[var(--accent)] transition-all" defaultValue={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Description</label>
                      <input type="text" className="w-full px-4 py-4 bg-[var(--bg2)] border border-[var(--border)] rounded-xl text-sm focus:border-[var(--accent)] transition-all" placeholder="Note..." />
                    </div>
                  </div>

                  {/* File Import Button */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold tracking-widest uppercase text-[var(--text3)]">Import from File</label>
                    <label className="flex items-center gap-3 w-full px-4 py-4 bg-[var(--bg2)] border border-dashed border-[var(--accent2)] rounded-xl text-sm text-[var(--text2)] hover:border-[var(--accent)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all cursor-pointer group">
                      <FileText size={18} className="text-[var(--text3)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-bold text-xs">Attach Receipt or Statement</div>
                        <div className="text-[10px] text-[var(--text3)] mt-0.5">PDF, CSV, Excel, PNG, JPG — auto-parse amounts</div>
                      </div>
                      <input type="file" accept=".pdf,.csv,.xlsx,.xls,.png,.jpg,.jpeg" className="hidden" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const label = e.target.closest('label');
                          const nameEl = label?.querySelector('.font-bold');
                          if (nameEl) nameEl.textContent = `📎 ${file.name}`;
                        }
                      }} />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <button className="py-4 bg-[var(--bg2)] border border-[var(--border)] rounded-xl text-sm font-bold text-[var(--text2)] hover:bg-red-500/10 hover:text-red-500 transition-all" onClick={() => navigate('home')}>Cancel</button>
                    <button className="py-4 bg-[var(--text)] text-[var(--bg)] rounded-xl text-sm font-bold hover:bg-[var(--accent)] transition-all shadow-lg" onClick={() => { 
                      const amtInput = document.querySelector('input[type="number"]') as HTMLInputElement;
                      const descInput = document.querySelector('input[placeholder="What was this for?"]') as HTMLInputElement;
                      const catSelect = document.querySelector('select') as HTMLSelectElement;
                      const dateInput = document.querySelector('input[type="date"]') as HTMLInputElement;

                      if (!amtInput.value) {
                        showToast('Please enter an amount');
                        return;
                      }

                      const newTxn = {
                        name: descInput?.value || catSelect.value,
                        date: new Date(dateInput.value || new Date()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: 'numeric' }),
                        amt: `${txnType === 'income' ? '+' : '-'}₹${parseFloat(amtInput.value).toLocaleString()}`,
                        type: txnType === 'income' ? 'inc' : 'exp',
                        icon: txnType === 'income' ? <ArrowUpRight size={14} /> : <ShoppingBag size={14} />
                      };

                      setTransactions(prev => [newTxn, ...prev]);
                      setIsTxnSuccess(true);
                      setTimeout(() => {
                        setIsTxnSuccess(false);
                        navigate('home');
                      }, 2000);
                    }}>Create Transaction</button>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isTxnSuccess && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
                  >
                    <motion.div 
                      initial={{ scale: 0.8, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.8, y: 20 }}
                      className="bg-[var(--surface)] p-10 rounded-[40px] text-center shadow-2xl max-w-sm w-full border border-[var(--border)]"
                    >
                      <div className="w-24 h-24 bg-[var(--green-bg)] text-[var(--green)] rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
                        <Check size={48} strokeWidth={3} />
                      </div>
                      <h3 className="editorial-serif text-3xl font-bold mb-2">Success!</h3>
                      <p className="text-[var(--text2)] text-sm mb-8">Your transaction has been recorded successfully.</p>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)]">Redirecting to Dashboard...</div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-10 flex justify-center">
                <button className="flex items-center gap-2 px-8 py-4 bg-[var(--accent3)] text-[var(--accent)] rounded-full font-bold text-sm hover:bg-[var(--accent2)] transition-all border border-[var(--accent2)]" onClick={() => navigate('all-transactions')}>
                  <ClipboardList size={18} />
                  View All Transactions Date-wise
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'chatbot' && (
          <motion.div 
            key="chatbot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page active bg-[var(--bg)] relative overflow-hidden"
          >
            {/* AI Background Animation */}
            <div className="ai-bg-animation">
              <div className="ai-grid-bg" />
              <div className="ai-glow" style={{ top: '20%', left: '10%' }} />
              <div className="ai-glow" style={{ bottom: '10%', right: '10%', animationDelay: '2s' }} />
            </div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.06]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-center">
                <h2 className="editorial-h1 text-8xl whitespace-nowrap">How can we<br />assist you?</h2>
              </div>
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)]">
                <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                  <ArrowLeft size={18} />
                </button>
                <div>
                  <div className="editorial-serif text-xl font-bold">Finnovo AI</div>
                  <div className="text-[11px] text-[var(--green)] mt-0.5">● Online · Financial Intelligence</div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {chatMessages.length === 0 && (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-3 animate-pulse">✦</div>
                    <h3 className="editorial-serif text-2xl font-bold mb-2">How can we assist you?</h3>
                    <p className="text-sm text-[var(--text2)] leading-relaxed mb-5">I'm your intelligent financial advisor. Ask me anything about your business.</p>
                    <div className="flex flex-col gap-2">
                      {[
                        "Why is my profit decreasing this month?",
                        "How can I reduce my operating expenses?",
                        "What's my projected revenue for Q2?"
                      ].map((s, i) => (
                        <button key={i} className="p-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-sm text-[var(--text2)] text-left hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent3)] transition-all" onClick={() => handleSendChat(s)}>{s}</button>
                      ))}
                    </div>
                  </div>
                )}
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex gap-2.5 items-end ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-7.5 h-7.5 rounded-full bg-[var(--accent3)] flex items-center justify-center text-sm flex-shrink-0">
                      {msg.role === 'user' ? 'R' : '✦'}
                    </div>
                    <div className={`max-w-[75%] p-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[var(--text)] text-[var(--bg)] rounded-br-sm' : 'bg-[var(--surface)] border border-[var(--border)] rounded-bl-sm'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-2.5 items-end">
                    <div className="w-7.5 h-7.5 rounded-full bg-[var(--accent3)] flex items-center justify-center text-sm flex-shrink-0">✦</div>
                    <div className="bg-[var(--surface)] border border-[var(--border)] p-3.5 rounded-2xl rounded-bl-sm">
                      <div className="typing-dots flex gap-1">
                        <span /><span /><span />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-[var(--surface)] border-t border-[var(--border)] flex gap-2.5 items-end">
                <textarea 
                  className="flex-1 p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-2xl text-sm focus:border-[var(--accent)] focus:bg-[var(--surface)] transition-all resize-none h-11 max-h-30 focus:outline-none" 
                  placeholder="Ask your AI advisor…"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendChat((e.target as HTMLTextAreaElement).value);
                      (e.target as HTMLTextAreaElement).value = '';
                    }
                  }}
                />
                <button className="w-11 h-11 bg-[var(--text)] text-[var(--bg)] rounded-full flex items-center justify-center text-lg hover:bg-[var(--accent)] hover:scale-110 transition-all" onClick={() => {
                  const input = document.querySelector('textarea') as HTMLTextAreaElement;
                  handleSendChat(input.value);
                  input.value = '';
                }}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'news' && (
          <motion.div 
            key="news"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)] overflow-y-auto"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Finance News</div>
            </div>

            <div className="p-6 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Recommended for You</h3>
                  <p className="text-sm text-[var(--text3)]">Based on your domain: Fintech & SaaS</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-[var(--accent)] text-white rounded-full text-xs font-bold">All</button>
                  <button className="px-4 py-2 bg-[var(--bg2)] text-[var(--text2)] rounded-full text-xs font-bold">Markets</button>
                  <button className="px-4 py-2 bg-[var(--bg2)] text-[var(--text2)] rounded-full text-xs font-bold">Tech</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Global Markets Rally as Inflation Cools to 3.1%', source: 'Finnovo Finance', time: '2h ago', img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80', tag: 'Markets' },
                  { title: 'RBI Holds Repo Rate at 6.25% for Q2 2026', source: 'Economic Times', time: '4h ago', img: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80', tag: 'Policy' },
                  { title: 'The Future of Digital Banking in India 2026', source: 'Future Pulse', time: '6h ago', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80', tag: 'Fintech' },
                  { title: 'Nifty 50 Crosses 25,000 Mark on Strong FII Flows', source: 'Mint', time: '8h ago', img: 'https://images.unsplash.com/photo-1642790551116-18e4f78a9c06?w=800&q=80', tag: 'Equities' },
                  { title: 'SME Lending Grows 28% YoY as NBFCs Expand', source: 'Business Standard', time: '12h ago', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80', tag: 'Credit' },
                  { title: 'GST Collections Hit ₹1.87 Lakh Cr in March 2026', source: 'Central Bank News', time: '1d ago', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', tag: 'Tax' },
                ].map((news, i) => (
                  <div key={i} className="square-card bg-[var(--surface)] border border-[var(--border)] overflow-hidden hover:shadow-xl transition-all group">
                    <div className="h-48 overflow-hidden">
                      <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text3)]">{news.source}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--accent3)] text-[var(--accent)] text-[9px] font-bold uppercase">{(news as any).tag || 'Finance'}</span>
                      </div>
                      <h4 className="font-bold text-sm leading-snug group-hover:text-[var(--accent)] transition-colors">{news.title}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-[var(--text3)] font-bold">{news.time}</span>
                        <div className="flex items-center gap-1 text-[var(--accent)] text-xs font-bold cursor-pointer">
                          Read More <ArrowUpRight size={12} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'goals' && (
          <motion.div 
            key="goals"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)]"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Goal Tracking</div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 pb-20">
              <div className="bg-gradient-to-br from-[var(--accent)] to-[var(--gold)] rounded-[18px] p-8 text-white text-center mb-6 shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Financial Freedom Path</h3>
                <p className="text-sm opacity-90">Track your milestones and stay focused on your long-term business objectives.</p>
              </div>

              <div className="editorial-serif text-xl font-bold mb-4 flex items-center gap-2">📌 Active Goals</div>
              <div className="space-y-4 mb-8">
                {activeGoals.map((goal) => (
                  <div key={goal.id} className={`bg-[var(--surface)] border border-[var(--border)] rounded-[18px] p-5 hover:shadow-md transition-all relative overflow-hidden ${goal.completed ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                    {goal.completed && (
                      <div className="absolute top-0 right-0 bg-[var(--green)] text-white px-3 py-1 text-[8px] font-bold uppercase tracking-widest rounded-bl-lg z-10">Completed</div>
                    )}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => toggleGoalCompletion(goal.id)}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${goal.completed ? 'bg-[var(--green)] border-[var(--green)] text-white' : 'border-[var(--border)] hover:border-[var(--accent)]'}`}
                        >
                          {goal.completed && <Check size={14} />}
                        </button>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] bg-[var(--accent3)] px-2 py-0.5 rounded inline-block">{goal.category}</span>
                            <span className={`text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border ${
                              goal.priority === 'High' ? 'text-red-500 border-red-500/20 bg-red-500/5' : 
                              goal.priority === 'Medium' ? 'text-orange-500 border-orange-500/20 bg-orange-500/5' : 
                              'text-blue-500 border-blue-500/20 bg-blue-500/5'
                            }`}>{goal.priority}</span>
                          </div>
                          <div className={`text-base font-bold ${goal.completed ? 'line-through' : ''}`}>{goal.name}</div>
                        </div>
                      </div>
                      <div className="editorial-serif text-2xl font-bold text-[var(--accent)]">{goal.pct}%</div>
                    </div>
                    <div className="h-2 bg-[var(--bg2)] rounded-full overflow-hidden mb-3">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${goal.pct}%` }}
                        className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]"
                      />
                    </div>
                    <div className="flex justify-between text-xs text-[var(--text2)]">
                      <span>Current: <span className="font-bold text-[var(--text)]">{goal.current}</span></span>
                      <span>Target: <span className="font-bold text-[var(--text)]">{goal.target}</span></span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="editorial-serif text-xl font-bold mb-4 flex items-center gap-2">✍️ Create New Goal</div>
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[18px] p-6 mb-5 shadow-sm">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1.5 block">Goal Title</label>
                      <input type="text" className="w-full p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] transition-all outline-none" placeholder="e.g. Increase catering sales" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1.5 block">Priority</label>
                      <select className="w-full p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] transition-all outline-none">
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1.5 block">Target Value</label>
                      <input type="text" className="w-full p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] transition-all outline-none" placeholder="e.g. ₹50,000" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1.5 block">Deadline</label>
                      <input type="date" className="w-full p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1.5 block">Requirements & Priorities</label>
                    <textarea className="w-full h-24 p-3 bg-[var(--bg2)] border border-[var(--border)] rounded-lg text-sm focus:border-[var(--accent)] transition-all resize-none outline-none" placeholder="What are the key requirements and priorities to achieve this?" />
                  </div>
                  <button className="w-full py-4 bg-[var(--text)] text-[var(--bg)] rounded-xl text-sm font-bold hover:bg-[var(--accent)] transition-all shadow-lg active:scale-[0.98]" onClick={() => showToast('Goal added successfully! 🎯')}>Create Goal</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'market' && (() => {
          const growthData = [
            { quarter: 'Q2 \'25', you: 11.2, market: 8.4, sector: 9.1 },
            { quarter: 'Q3 \'25', you: 14.8, market: 9.3, sector: 10.2 },
            { quarter: 'Q4 \'25', you: 17.1, market: 10.1, sector: 11.8 },
            { quarter: 'Q1 \'26', you: 18.7, market: 11.4, sector: 12.4 },
          ];
          const sentimentData = [
            { month: 'Oct', score: 62 }, { month: 'Nov', score: 68 }, { month: 'Dec', score: 74 },
            { month: 'Jan', score: 70 }, { month: 'Feb', score: 76 }, { month: 'Mar', score: 81 },
          ];
          return (
            <motion.div
              key="market"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="page active bg-[var(--bg)] overflow-y-auto"
            >
              <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
                <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                  <ArrowLeft size={18} />
                </button>
                <div>
                  <div className="editorial-serif text-2xl font-bold">Market Analysis</div>
                  <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest font-bold">Live Intelligence · Q1 2026</div>
                </div>
              </div>

              <div className="flex-1 p-6 space-y-8 pb-28">

                {/* Hero Sentiment Banner */}
                <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent)] opacity-5 rounded-bl-full pointer-events-none" />
                  <div className="inline-flex items-center gap-2 bg-[var(--accent3)] border border-[var(--accent2)] rounded-full px-4 py-1.5 text-xs font-bold text-[var(--accent)] mb-5 uppercase tracking-widest">🍽️ Food & Beverage · India 2026</div>
                  <h2 className="editorial-serif text-4xl font-bold leading-tight mb-3">
                    Market Sentiment: <span className="text-[var(--green)]">Bullish</span>
                  </h2>
                  <p className="text-[var(--text2)] leading-relaxed max-w-2xl mb-6">
                    India's F&B sector is experiencing its strongest quarter in 3 years, driven by urban consumption recovery, rising disposable incomes, and digital ordering growth post-UPI expansion. Your business is outperforming <strong>82% of local competitors</strong> in customer retention.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'Sector Growth', val: '+12.4%', color: 'var(--green)', icon: '📈' },
                      { label: 'Your Growth', val: '+18.7%', color: 'var(--accent)', icon: '🚀' },
                      { label: 'Consumer Index', val: '81 / 100', color: 'var(--blue)', icon: '💭' },
                      { label: 'Sector Inflation', val: '4.2%', color: 'var(--gold)', icon: '⚡' },
                      { label: 'Digital Adoption', val: '85%', color: 'var(--accent)', icon: '📱' },
                      { label: 'Competitor Avg', val: '+9.2%', color: 'var(--text3)', icon: '🏢' },
                      { label: 'Supply Chain', val: 'Stable', color: 'var(--green)', icon: '🔗' },
                      { label: 'UPI Txn Growth', val: '+31%', color: 'var(--blue)', icon: '💳' },
                    ].map((stat, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-3 bg-[var(--bg2)] rounded-xl border border-[var(--border)]">
                        <div className="text-base mb-0.5">{stat.icon}</div>
                        <div className="text-[9px] font-bold text-[var(--text3)] uppercase tracking-widest mb-0.5">{stat.label}</div>
                        <div className="text-base font-bold" style={{ color: stat.color }}>{stat.val}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Growth vs Market Chart */}
                <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="font-bold text-sm">Your Growth vs Market & Sector</h3>
                      <p className="text-[10px] text-[var(--text3)] mt-0.5 uppercase tracking-widest">YoY revenue growth % — last 4 quarters</p>
                    </div>
                    <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest flex-wrap justify-end">
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--accent)] inline-block" />You</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--blue)] inline-block" />Sector</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--text3)] opacity-50 inline-block" />Market</span>
                    </div>
                  </div>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={growthData} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="quarter" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                        <YAxis tickFormatter={v => `${v}%`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: number) => [`${v}%`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px' }} />
                        <Bar dataKey="you" fill="var(--accent)" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="sector" fill="var(--blue)" radius={[6, 6, 0, 0]} opacity={0.7} />
                        <Bar dataKey="market" fill="var(--text3)" radius={[6, 6, 0, 0]} opacity={0.3} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-5 p-4 bg-[var(--accent3)] border border-[var(--accent2)] rounded-xl text-xs leading-relaxed">
                    <strong className="text-[var(--accent)]">Key Insight:</strong> Your Q1 2026 growth of 18.7% outpaces the sector by 6.3 percentage points — the widest gap in 4 quarters. This acceleration is driven by strong repeat order rates and digital channel expansion.
                  </div>
                </div>

                {/* Consumer Sentiment Trend + Market Share side by side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <h3 className="font-bold text-sm mb-1">Consumer Sentiment Index</h3>
                    <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-4">F&B sector confidence score · Oct 2025–Mar 2026</p>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={sentimentData}>
                          <defs>
                            <linearGradient id="gradSentiment" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--blue)" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="var(--blue)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis domain={[50, 90]} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px' }} />
                          <Area type="monotone" dataKey="score" stroke="var(--blue)" strokeWidth={2.5} fill="url(#gradSentiment)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-xs text-[var(--text2)]">Current score: <strong className="text-[var(--blue)]">81/100</strong> — 6-month high</div>
                      <div className="text-[10px] text-[var(--green)] font-bold">↑ 19 pts since Oct</div>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <h3 className="font-bold text-sm mb-1">Market Share Distribution</h3>
                    <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-4">Local F&B competitive landscape</p>
                    <div className="space-y-4">
                      {[
                        { name: 'Your Business', share: 14.2, color: 'var(--accent)', change: '+2.1%' },
                        { name: 'Top Competitor', share: 22.5, color: 'var(--blue)', change: '-0.8%' },
                        { name: 'Cluster Average', share: 8.4, color: 'var(--text3)', change: '+0.3%' },
                        { name: 'Fragmented Others', share: 54.9, color: 'var(--border)', change: '-1.6%' },
                      ].map((s, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-1.5 text-xs font-bold">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-sm inline-block flex-shrink-0" style={{ backgroundColor: s.color }} />
                              <span>{s.name}</span>
                              <span className={`text-[9px] ${s.change.startsWith('+') ? 'text-[var(--green)]' : 'text-[var(--red)]'}`}>{s.change}</span>
                            </div>
                            <span className="text-[var(--text3)]">{s.share}%</span>
                          </div>
                          <div className="h-2 bg-[var(--bg2)] rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${s.share}%` }} transition={{ duration: 0.9, delay: i * 0.1 }} className="h-full rounded-full" style={{ backgroundColor: s.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 p-3 bg-[var(--green-bg)] border border-[var(--green)]/20 rounded-xl text-xs">
                      <strong className="text-[var(--green)]">Trend:</strong> Your share grew 2.1 pts YoY while the top competitor lost ground — a rare reversal driven by your digital loyalty programme.
                    </div>
                  </div>
                </div>

                {/* 2026 Market Trends */}
                <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                  <h3 className="font-bold text-sm mb-1">2026 Market Trend Signals</h3>
                  <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-6">Current macro & sector trends — relevance score for your business</p>
                  <div className="space-y-5">
                    {[
                      { trend: 'UPI-linked loyalty & cashback', prob: 94, impact: 'Critical', color: 'var(--accent)', note: 'NPCI reports 31% YoY UPI growth in F&B; loyalty integrations drive 2.4× repeat orders.' },
                      { trend: 'Quick Commerce (10-min delivery)', prob: 88, impact: 'High', color: 'var(--blue)', note: 'Blinkit & Zepto expanded to 40+ cities in Q1 2026 — direct competitive pressure on in-store.' },
                      { trend: 'Sustainable & clean-label packaging', prob: 79, impact: 'High', color: 'var(--green)', note: 'FSSAI draft mandates eco-labelling by Dec 2026. Early adopters see 18% brand premium.' },
                      { trend: 'AI-personalised menu & pricing', prob: 65, impact: 'Medium', color: 'var(--gold)', note: 'Dynamic pricing pilots by Swiggy show 11% uplift in average order value in metro markets.' },
                      { trend: 'Voice & vernacular ordering', prob: 42, impact: 'Low', color: 'var(--text3)', note: 'Growing in Tier 2–3 markets but sub-5% of current order mix nationally.' },
                    ].map((t, i) => (
                      <div key={i} className="p-4 bg-[var(--bg2)] rounded-xl border border-[var(--border)]">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold">{t.trend}</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${t.color}20`, color: t.color }}>{t.impact}</span>
                          </div>
                          <span className="text-xs font-bold" style={{ color: t.color }}>{t.prob}%</span>
                        </div>
                        <div className="h-1.5 bg-[var(--bg)] rounded-full overflow-hidden mb-2">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${t.prob}%` }} transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }} className="h-full rounded-full" style={{ backgroundColor: t.color }} />
                        </div>
                        <p className="text-[10px] text-[var(--text3)] leading-relaxed">{t.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SWOT + Competitor Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <h3 className="font-bold text-sm mb-5">SWOT vs Market · 2026</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Strengths', color: 'var(--green)', bg: 'var(--green-bg)', items: ['High NPS & repeat rate (68%)', 'AI-powered ops cut cost 14%', 'Premium brand positioning'] },
                        { label: 'Weaknesses', color: 'var(--red)', bg: 'var(--red-bg)', items: ['Limited Tier 2 city presence', 'High CAC vs digital natives', 'Tech dependency risk'] },
                        { label: 'Opportunities', color: 'var(--accent)', bg: 'var(--accent3)', items: ['ONDC seller onboarding', 'B2B corporate catering', 'Franchise model expansion'] },
                        { label: 'Threats', color: 'var(--text3)', bg: 'var(--bg2)', items: ['Blinkit / Zepto competition', 'Raw material cost inflation', 'FSSAI compliance burden'] },
                      ].map((q, i) => (
                        <div key={i} className="p-4 rounded-2xl border" style={{ backgroundColor: q.bg, borderColor: `${q.color}30` }}>
                          <div className="text-[10px] font-bold uppercase mb-2" style={{ color: q.color }}>{q.label}</div>
                          <ul className="space-y-1">
                            {q.items.map((item, j) => (
                              <li key={j} className="text-[10px] text-[var(--text)] flex items-start gap-1.5">
                                <span className="mt-0.5 flex-shrink-0" style={{ color: q.color }}>•</span>{item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <h3 className="font-bold text-sm mb-5">Competitor Scorecard</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-[var(--border)]">
                            <th className="pb-3 text-[9px] font-bold uppercase text-[var(--text3)]">Metric</th>
                            <th className="pb-3 text-[9px] font-bold uppercase text-[var(--accent)]">You</th>
                            <th className="pb-3 text-[9px] font-bold uppercase text-[var(--text3)]">Comp. A</th>
                            <th className="pb-3 text-[9px] font-bold uppercase text-[var(--text3)]">Comp. B</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                          {[
                            { f: 'Avg Order Value', y: '₹640', a: '₹510', b: '₹390' },
                            { f: 'NPS Score', y: '72', a: '58', b: '44' },
                            { f: 'Delivery SLA', y: '28 min', a: '35 min', b: '45 min' },
                            { f: 'Digital Orders', y: '67%', a: '51%', b: '38%' },
                            { f: 'Repeat Rate', y: '68%', a: '54%', b: '39%' },
                            { f: 'Revenue Growth', y: '+18.7%', a: '+10.2%', b: '+6.8%' },
                          ].map((row, i) => (
                            <tr key={i}>
                              <td className="py-3 text-[10px] font-bold text-[var(--text3)]">{row.f}</td>
                              <td className="py-3 text-[11px] font-bold text-[var(--accent)]">{row.y}</td>
                              <td className="py-3 text-[10px] text-[var(--text2)]">{row.a}</td>
                              <td className="py-3 text-[10px] text-[var(--text2)]">{row.b}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-5 p-3 bg-[var(--accent3)] border border-[var(--accent2)] rounded-xl text-[10px] text-[var(--text2)] leading-relaxed">
                      <strong className="text-[var(--accent)]">Edge:</strong> You lead on all 6 key metrics. The largest gap is Repeat Rate (+14pts vs Comp A) — a strong moat that's very hard for competitors to replicate quickly.
                    </div>
                  </div>
                </div>

                {/* Strategic Playbook */}
                <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                  <div className="flex items-center gap-3 mb-6">
                    <Lightbulb size={22} className="text-[var(--gold)]" />
                    <div>
                      <h3 className="editorial-serif text-xl font-bold">Q2 2026 Strategic Playbook</h3>
                      <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mt-0.5">AI-generated recommendations based on your data + current market signals</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                      { icon: <TrendingUp size={18} />, color: 'var(--green)', bg: 'var(--green-bg)', title: 'Ride the UPI Wave', priority: 'P1 · High ROI', body: 'Launch a UPI-cashback loyalty programme before Eid (March 31). Sector data shows 2.4× repeat order uplift. Estimated cost: ₹15K/mo; projected revenue delta: +₹80K/mo.', cta: 'Design Programme →' },
                      { icon: <AlertTriangle size={18} />, color: 'var(--gold)', bg: '#fef9c388', title: 'Defend vs Quick Commerce', priority: 'P1 · Urgent', body: 'Blinkit entered your delivery radius in Feb 2026. 11% of your weekend orders may shift. Counter with a "Ready in 20 min" in-app badge and guaranteed-time discounts for loyal users.', cta: 'Set Speed SLA →' },
                      { icon: <Target size={18} />, color: 'var(--blue)', bg: '#eff6ff88', title: 'ONDC Seller Listing', priority: 'P2 · Growth', body: 'ONDC buyer-side apps now cover 300+ cities. Listing adds zero incremental ops cost. Early movers in your category report 18–25% new customer acquisition through the network.', cta: 'Start Onboarding →' },
                    ].map((s, i) => (
                      <div key={i} className="p-5 rounded-2xl border" style={{ backgroundColor: s.bg, borderColor: `${s.color}25` }}>
                        <div className="flex items-center gap-2 mb-2">
                          <span style={{ color: s.color }}>{s.icon}</span>
                          <div>
                            <div className="text-xs font-bold">{s.title}</div>
                            <div className="text-[9px] font-bold uppercase tracking-widest" style={{ color: s.color }}>{s.priority}</div>
                          </div>
                        </div>
                        <p className="text-xs text-[var(--text2)] leading-relaxed mb-4">{s.body}</p>
                        <button className="text-xs font-bold hover:underline" style={{ color: s.color }}>{s.cta}</button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })()}

        {currentPage === 'summary' && (
          <motion.div 
            key="summary"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)] overflow-y-auto"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Summary Reports</div>
            </div>

            <div className="p-6 space-y-8 pb-24">
              <div className="flex border-b border-[var(--border)] bg-[var(--surface)] -mx-6 px-6">
                <button className={`flex-1 py-4 text-center text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${summaryTab === 'monthly' ? 'text-[var(--accent)] border-[var(--accent)]' : 'text-[var(--text3)] border-transparent'}`} onClick={() => setSummaryTab('monthly')}>Monthly View</button>
                <button className={`flex-1 py-4 text-center text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${summaryTab === 'weekly' ? 'text-[var(--accent)] border-[var(--accent)]' : 'text-[var(--text3)] border-transparent'}`} onClick={() => setSummaryTab('weekly')}>Weekly View</button>
              </div>

              {summaryTab === 'monthly' ? (
                <div className="space-y-8">
                  <div className="square-card bg-[var(--text)] text-[var(--bg)] p-8 relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full" />
                    <div className="text-[11px] font-bold tracking-widest uppercase opacity-60 mb-2">Net Profit Margin — March 2026</div>
                    <div className="editorial-serif text-6xl font-bold mb-4">28.4%</div>
                    <div className="flex items-center gap-2 text-[var(--green)] font-bold">
                      <ArrowUpRight size={18} />
                      <span>+4.2% Growth from Feb</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-6">
                      <h3 className="text-[11px] font-bold tracking-widest uppercase text-[var(--text3)] mb-6">Revenue vs Expense Trends</h3>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={[
                            { name: 'Oct', rev: 45000, exp: 38000 },
                            { name: 'Nov', rev: 52000, exp: 41000 },
                            { name: 'Dec', rev: 78000, exp: 55000 },
                            { name: 'Jan', rev: 61000, exp: 48000 },
                            { name: 'Feb', rev: 68000, exp: 51000 },
                            { name: 'Mar', rev: 82400, exp: 60800 },
                          ]}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={(val) => `₹${val/1000}K`} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px' }} />
                            <Area type="monotone" dataKey="rev" name="Revenue" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.1} strokeWidth={3} />
                            <Area type="monotone" dataKey="exp" name="Expense" stroke="var(--text)" fill="var(--text)" fillOpacity={0.05} strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-6">
                      <h3 className="text-[11px] font-bold tracking-widest uppercase text-[var(--text3)] mb-6">Expense Breakdown by Category</h3>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                            <Pie
                              data={[
                                { name: 'Inventory', value: 45 },
                                { name: 'Salaries', value: 30 },
                                { name: 'Marketing', value: 15 },
                                { name: 'Other', value: 10 }
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              <Cell fill="var(--accent)" />
                              <Cell fill="var(--blue)" />
                              <Cell fill="var(--green)" />
                              <Cell fill="var(--gold)" />
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px' }} />
                            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                          </RePieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <div className="flex items-center gap-3 mb-6">
                      <FileText size={24} className="text-[var(--accent)]" />
                      <h3 className="editorial-serif text-xl font-bold">Detailed Written Insights</h3>
                    </div>
                    <div className="h-64 overflow-y-auto pr-4 space-y-6 custom-scrollbar">
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text)] mb-2">Revenue Growth Analysis</h4>
                        <p className="text-sm text-[var(--text2)] leading-relaxed">
                          This month, our revenue has seen a significant uptick, primarily driven by the successful launch of our new product line. The 15% month-over-month growth indicates strong market acceptance. However, we need to monitor the customer acquisition cost (CAC) which has slightly increased by 2.4%.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text)] mb-2">Operational Efficiency</h4>
                        <p className="text-sm text-[var(--text2)] leading-relaxed">
                          Operating expenses have been well-contained, showing only a marginal 1.2% increase despite the higher sales volume. This suggests our recent supply chain optimizations are yielding positive results. The logistics cost reduction initiative has successfully saved ₹4,500 this month.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text)] mb-2">Cash Flow Health</h4>
                        <p className="text-sm text-[var(--text2)] leading-relaxed">
                          Our cash conversion cycle has improved by 3 days, meaning we are turning inventory into cash faster. This is a crucial metric for our liquidity. We should continue to negotiate better payment terms with our top 5 suppliers to further enhance our cash position.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text)] mb-2">Risk Assessment</h4>
                        <p className="text-sm text-[var(--text2)] leading-relaxed">
                          While overall performance is strong, there is a growing concentration risk with our top 3 clients accounting for 42% of total revenue. Diversifying our client base should be a strategic priority for the upcoming quarter to mitigate potential revenue shocks.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[var(--bg2)] border border-[var(--border)] p-8 rounded-3xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Sparkles size={24} className="text-[var(--accent)]" />
                      <h3 className="editorial-serif text-xl font-bold">AI Monthly Insights & Predictions</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl">
                          <div className="text-xs font-bold text-[var(--accent)] uppercase mb-1">Growth Trend</div>
                          <p className="text-sm">Revenue is projected to hit <span className="font-bold">₹95,000</span> next month based on a 15% month-over-month growth rate in the E-commerce sector.</p>
                        </div>
                        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl">
                          <div className="text-xs font-bold text-[var(--blue)] uppercase mb-1">Efficiency Alert</div>
                          <p className="text-sm">Operating expenses rose by 8% this month. Reducing logistics costs by <span className="font-bold">₹3,200</span> could improve margin by 1.2%.</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl">
                          <div className="text-xs font-bold text-[var(--green)] uppercase mb-1">Retention Prediction</div>
                          <p className="text-sm">Customer retention is expected to rise to <span className="font-bold">85%</span> following the recent loyalty program launch.</p>
                        </div>
                        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl">
                          <div className="text-xs font-bold text-[var(--gold)] uppercase mb-1">Actionable Step</div>
                          <p className="text-sm">Re-allocate ₹5,000 from underperforming social ads to search engine marketing for a projected 2.5x ROI increase.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-5">
                      <div className="text-[10px] font-bold text-[var(--text3)] uppercase mb-1">Weekly Revenue</div>
                      <div className="text-2xl font-bold text-[var(--text)]">₹18,450</div>
                      <div className="text-[10px] text-[var(--green)] font-bold mt-1">+12% vs last week</div>
                    </div>
                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-5">
                      <div className="text-[10px] font-bold text-[var(--text3)] uppercase mb-1">Avg Transaction</div>
                      <div className="text-2xl font-bold text-[var(--text)]">₹420</div>
                      <div className="text-[10px] text-[var(--red)] font-bold mt-1">-3% vs last week</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-6">
                      <h3 className="text-[11px] font-bold tracking-widest uppercase text-[var(--text3)] mb-6">Daily Transaction Volume</h3>
                      <div className="h-48 flex items-end justify-between gap-1">
                        {[
                          { day: 'M', val: 45 },
                          { day: 'T', val: 38 },
                          { day: 'W', val: 52 },
                          { day: 'T', val: 48 },
                          { day: 'F', val: 85 },
                          { day: 'S', val: 92 },
                          { day: 'S', val: 75 },
                        ].map((d, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-2">
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${d.val}%` }}
                              className="w-full bg-[var(--accent)] opacity-80 rounded-t-sm"
                            />
                            <span className="text-[10px] font-bold text-[var(--text3)]">{d.day}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="square-card bg-[var(--surface)] border border-[var(--border)] p-6">
                      <h3 className="text-[11px] font-bold tracking-widest uppercase text-[var(--text3)] mb-6">Customer Traffic Heatmap</h3>
                      <div className="grid grid-cols-7 gap-1">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                          <div key={`${d}-${i}`} className="text-[8px] font-bold text-center text-[var(--text3)] mb-1">{d}</div>
                        ))}
                        {Array.from({ length: 28 }).map((_, i) => {
                          const intensity = Math.floor(Math.random() * 4);
                          const colors = ['bg-[var(--bg2)]', 'bg-[var(--accent3)]', 'bg-[var(--accent)]/40', 'bg-[var(--accent)]'];
                          return (
                            <div key={i} className={`aspect-square rounded-sm ${colors[intensity]}`} title={`Day ${i+1}: ${intensity * 25}% Traffic`} />
                          );
                        })}
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[8px] font-bold text-[var(--text3)] uppercase">
                        <span>Low Traffic</span>
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-[var(--bg2)] rounded-sm" />
                          <div className="w-2 h-2 bg-[var(--accent3)] rounded-sm" />
                          <div className="w-2 h-2 bg-[var(--accent)]/40 rounded-sm" />
                          <div className="w-2 h-2 bg-[var(--accent)] rounded-sm" />
                        </div>
                        <span>Peak Traffic</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Zap size={24} className="text-[var(--gold)]" />
                      <h3 className="editorial-serif text-xl font-bold">Weekly Performance & Action Steps</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-5 bg-[var(--bg2)] rounded-2xl border border-[var(--border)]">
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp size={18} className="text-[var(--green)]" />
                          <span className="text-xs font-bold uppercase tracking-widest">Growth Insight</span>
                        </div>
                        <p className="text-sm text-[var(--text2)]">Revenue increased by <span className="font-bold text-[var(--text)]">12%</span> this week, primarily driven by the weekend sales surge.</p>
                      </div>
                      <div className="p-5 bg-[var(--bg2)] rounded-2xl border border-[var(--border)]">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle size={18} className="text-[var(--red)]" />
                          <span className="text-xs font-bold uppercase tracking-widest">Anomaly Detected</span>
                        </div>
                        <p className="text-sm text-[var(--text2)]">Unusual spike in <span className="font-bold text-[var(--text)]">Utility Expenses</span> on Wednesday. Recommend checking for leaks or equipment issues.</p>
                      </div>
                      <div className="p-5 bg-[var(--bg2)] rounded-2xl border border-[var(--border)]">
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle2 size={18} className="text-[var(--blue)]" />
                          <span className="text-xs font-bold uppercase tracking-widest">Actionable Step</span>
                        </div>
                        <p className="text-sm text-[var(--text2)]">Launch a <span className="font-bold text-[var(--text)]">Flash Sale</span> on Tuesday to boost mid-week traffic which is currently 15% below average.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {currentPage === 'insights' && (
          <motion.div 
            key="insights"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="page active bg-[var(--bg)]"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Financial Insights</div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 pb-24 space-y-6">
              {[
                { 
                  tag: 'Revenue Optimization', 
                  title: 'Peak Sales Pattern Detected', 
                  desc: 'Your revenue consistently peaks on Fridays between 6 PM and 9 PM, contributing to 22% of your weekly total.', 
                  action: 'Increase staffing by 15% during these hours to maximize throughput.',
                  color: 'var(--accent)', 
                  icon: <TrendingUp size={20} />
                },
                { 
                  tag: 'Expense Control', 
                  title: 'Anomalous Utility Spike', 
                  desc: 'Electricity costs have risen by 14% this month despite stable production volume. This suggests equipment inefficiency.', 
                  action: 'Schedule a maintenance check for the HVAC system and refrigeration units.',
                  color: 'var(--blue)', 
                  icon: <AlertCircle size={20} />
                },
                { 
                  tag: 'Cash Flow Strategy', 
                  title: 'Receivables Delay Warning', 
                  desc: 'Average payment cycle has extended from 12 to 18 days. This could impact your Q2 liquidity.', 
                  action: 'Implement automated invoice reminders and offer a 2% discount for early payments.',
                  color: 'var(--gold)', 
                  icon: <DollarSign size={20} />
                },
                { 
                  tag: 'Market Positioning', 
                  title: 'Competitive Pricing Edge', 
                  desc: 'Your core products are priced 8% lower than the new market entrant while maintaining higher quality ratings.', 
                  action: 'Leverage this in your social media marketing to capture shifting market share.',
                  color: 'var(--green)', 
                  icon: <Target size={20} />
                }
              ].map((insight, i) => (
                <div key={i} className="square-card p-6 bg-[var(--surface)] border border-[var(--border)] relative overflow-hidden group hover:shadow-xl transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity" style={{ color: insight.color }}>
                    {insight.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: insight.color }} />
                    <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: insight.color }}>{insight.tag}</span>
                  </div>
                  <h3 className="editorial-serif text-xl font-bold mb-3 leading-tight">{insight.title}</h3>
                  <p className="text-sm text-[var(--text2)] leading-relaxed mb-4">{insight.desc}</p>
                  <div className="p-4 bg-[var(--bg2)] rounded-xl border border-[var(--border)]">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1">Recommended Action</div>
                    <div className="text-xs font-medium text-[var(--text)]">{insight.action}</div>
                  </div>
                  <button className="mt-4 w-full py-3 border border-[var(--border)] rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[var(--text)] hover:text-[var(--bg)] transition-all">Execute Strategy</button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {currentPage === 'all-transactions' && (
          <motion.div key="all-transactions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">All Transactions</div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-4xl mx-auto space-y-4">
                {transactions.map((t, i) => (
                  <div key={i} className="bg-[var(--surface)] border border-[var(--border)] p-5 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${t.type === 'inc' ? 'bg-[var(--green-bg)] text-[var(--green)]' : 'bg-[var(--red-bg)] text-[var(--red)]'}`}>
                        {t.icon}
                      </div>
                      <div>
                        <div className="font-bold text-[var(--text)]">{t.name}</div>
                        <div className="text-xs text-[var(--text3)]">{t.date}</div>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${t.type === 'inc' ? 'text-[var(--green)]' : 'text-[var(--red)]'}`}>
                      {t.amt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'explorer' && (() => {
          const revenueData = [
            { month: 'Oct', revenue: 420000, expenses: 310000, profit: 110000 },
            { month: 'Nov', revenue: 480000, expenses: 340000, profit: 140000 },
            { month: 'Dec', revenue: 610000, expenses: 390000, profit: 220000 },
            { month: 'Jan', revenue: 520000, expenses: 350000, profit: 170000 },
            { month: 'Feb', revenue: 570000, expenses: 360000, profit: 210000 },
            { month: 'Mar', revenue: 640000, expenses: 380000, profit: 260000 },
          ];
          const categoryData = [
            { name: 'Inventory', value: 45, color: 'var(--accent)' },
            { name: 'Marketing', value: 22, color: 'var(--blue)' },
            { name: 'Salaries', value: 20, color: 'var(--green)' },
            { name: 'Utilities', value: 8, color: 'var(--gold)' },
            { name: 'Other', value: 5, color: 'var(--red)' },
          ];
          const cashflowData = [
            { week: 'W1', inflow: 160000, outflow: 95000 },
            { week: 'W2', inflow: 140000, outflow: 110000 },
            { week: 'W3', inflow: 190000, outflow: 88000 },
            { week: 'W4', inflow: 150000, outflow: 87000 },
          ];
          const txnVolumeData = [
            { day: 'Mon', count: 24 }, { day: 'Tue', count: 18 }, { day: 'Wed', count: 32 },
            { day: 'Thu', count: 27 }, { day: 'Fri', count: 41 }, { day: 'Sat', count: 38 }, { day: 'Sun', count: 15 },
          ];
          const kpis = [
            { label: 'Total Revenue', val: '₹6.4L', delta: '+12.3%', up: true, sub: 'vs last month' },
            { label: 'Net Profit', val: '₹2.6L', delta: '+18.7%', up: true, sub: 'vs last month' },
            { label: 'Burn Rate', val: '₹38K', delta: '-4.2%', up: false, sub: 'daily avg' },
            { label: 'Runway', val: '14 mo', delta: '+2 mo', up: true, sub: 'at current spend' },
          ];
          const insights = [
            { icon: '📈', color: 'var(--green)', bg: 'var(--green-bg)', title: 'Revenue Momentum', body: 'Revenue grew 12.3% MoM — fastest pace in 6 months. Inventory turnover improved by 8%, driving margin expansion.' },
            { icon: '⚠️', color: 'var(--gold)', bg: '#fef9c3', title: 'Marketing Spike', body: 'Marketing spend spiked 42% on Wed Mar 19. This deviates from your weekly baseline by 2.4σ. Review ad campaigns.' },
            { icon: '💡', color: 'var(--accent)', bg: 'var(--accent3)', title: 'Cash Flow Opportunity', body: 'Week 3 inflow-to-outflow ratio is 2.16× — your best week. Replicate by scheduling bulk orders Tuesday–Wednesday.' },
            { icon: '🔻', color: 'var(--red)', bg: 'var(--red-bg)', title: 'Utility Creep', body: 'Utility costs up 11% since January, now trending above seasonal norms. Audit subscriptions and idle services.' },
          ];
          return (
            <motion.div key="explorer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
              <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
                <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                  <ArrowLeft size={18} />
                </button>
                <div>
                  <div className="editorial-serif text-2xl font-bold">Financial Explorer</div>
                  <div className="text-[10px] text-[var(--text3)] uppercase tracking-widest font-bold">Deep Analytics · March 2026</div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 pb-28">
                <div className="max-w-6xl mx-auto space-y-8">

                  {/* KPI Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {kpis.map((k, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="bg-[var(--surface)] border border-[var(--border)] p-5 rounded-2xl">
                        <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text3)] mb-1">{k.label}</div>
                        <div className="editorial-serif text-2xl font-bold mb-1">{k.val}</div>
                        <div className={`text-[10px] font-bold ${k.up ? 'text-[var(--green)]' : 'text-[var(--red)]'}`}>{k.delta} <span className="text-[var(--text3)] font-normal">{k.sub}</span></div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Revenue vs Expenses Area Chart */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-base">Revenue · Expenses · Profit</h3>
                        <p className="text-[11px] text-[var(--text3)]">6-month trend analysis — Oct 2025 to Mar 2026</p>
                      </div>
                      <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--accent)] inline-block" />Revenue</span>
                        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--red)] inline-block" />Expenses</span>
                        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[var(--green)] inline-block" />Profit</span>
                      </div>
                    </div>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} />
                              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--red)" stopOpacity={0.2} />
                              <stop offset="95%" stopColor="var(--red)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--green)" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="var(--green)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tickFormatter={v => `₹${v / 1000}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip formatter={(v: number) => [`₹${(v / 1000).toFixed(0)}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px' }} />
                          <Area type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2.5} fill="url(#gradRevenue)" />
                          <Area type="monotone" dataKey="expenses" stroke="var(--red)" strokeWidth={2} fill="url(#gradExpense)" />
                          <Area type="monotone" dataKey="profit" stroke="var(--green)" strokeWidth={2} fill="url(#gradProfit)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Pie + Bar row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                      <h3 className="font-bold text-sm mb-1">Expense Distribution</h3>
                      <p className="text-[10px] text-[var(--text3)] mb-4 uppercase tracking-widest">Where every rupee goes</p>
                      <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                            <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                              {categoryData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v: number) => [`${v}%`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '11px' }} />
                          </RePieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {categoryData.map((c, i) => (
                          <div key={i} className="flex items-center gap-2 text-[10px] font-bold">
                            <span className="w-2.5 h-2.5 rounded-sm inline-block flex-shrink-0" style={{ backgroundColor: c.color }} />
                            <span>{c.name}</span>
                            <span className="text-[var(--text3)] ml-auto">{c.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                      <h3 className="font-bold text-sm mb-1">Weekly Cash Flow</h3>
                      <p className="text-[10px] text-[var(--text3)] mb-4 uppercase tracking-widest">Inflow vs Outflow · March 2026</p>
                      <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={cashflowData} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                            <XAxis dataKey="week" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                            <YAxis tickFormatter={v => `₹${v / 1000}K`} tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: number) => [`₹${(v / 1000).toFixed(0)}K`]} contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px' }} />
                            <Bar dataKey="inflow" fill="var(--green)" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="outflow" fill="var(--red)" radius={[6, 6, 0, 0]} opacity={0.75} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex gap-4 mt-3 text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[var(--green)] inline-block" />Inflow</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[var(--red)] inline-block opacity-75" />Outflow</span>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Volume Bar */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-sm">Transaction Volume by Day</h3>
                        <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mt-0.5">Daily activity heatmap · This week</p>
                      </div>
                      <div className="text-right">
                        <div className="editorial-serif text-2xl font-bold">195</div>
                        <div className="text-[10px] text-[var(--green)] font-bold">↑ 14% vs last week</div>
                      </div>
                    </div>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={txnVolumeData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                          <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: 'var(--text3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px', fontSize: '12px' }} />
                          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                            {txnVolumeData.map((entry, index) => (
                              <Cell key={index} fill={entry.count === Math.max(...txnVolumeData.map(d => d.count)) ? 'var(--accent)' : 'var(--accent3)'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-[var(--text3)] mt-2 text-center">Friday is your peak transaction day — consider scheduling reconciliation on Saturdays.</p>
                  </div>

                  {/* Spending detail bars */}
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl">
                    <h3 className="font-bold text-sm mb-1">Category Spending vs Budget</h3>
                    <p className="text-[10px] text-[var(--text3)] uppercase tracking-widest mb-6">Actual vs allocated — March 2026</p>
                    <div className="space-y-5">
                      {[
                        { label: 'Inventory', actual: 45, budget: 42, color: 'var(--accent)', amt: '₹1.71L' },
                        { label: 'Marketing', actual: 22, budget: 18, color: 'var(--blue)', amt: '₹83.6K' },
                        { label: 'Salaries', actual: 20, budget: 22, color: 'var(--green)', amt: '₹76K' },
                        { label: 'Utilities', actual: 8, budget: 6, color: 'var(--gold)', amt: '₹30.4K' },
                        { label: 'Other', actual: 5, budget: 12, color: 'var(--text3)', amt: '₹19K' },
                      ].map(item => (
                        <div key={item.label}>
                          <div className="flex justify-between items-center text-xs mb-1.5">
                            <span className="font-bold">{item.label}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-[var(--text3)]">{item.amt}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.actual > item.budget ? 'bg-[var(--red-bg)] text-[var(--red)]' : 'bg-[var(--green-bg)] text-[var(--green)]'}`}>
                                {item.actual > item.budget ? `+${item.actual - item.budget}% over` : `${item.budget - item.actual}% under`}
                              </span>
                            </div>
                          </div>
                          <div className="h-3 bg-[var(--bg2)] rounded-full overflow-hidden relative">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.budget}%` }} transition={{ duration: 0.8, delay: 0.2 }} className="h-full rounded-full opacity-30 absolute" style={{ backgroundColor: item.color }} />
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.actual}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full absolute" style={{ backgroundColor: item.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles size={18} className="text-[var(--accent)]" />
                      <h3 className="font-bold text-sm uppercase tracking-widest">AI-Powered Insights</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {insights.map((ins, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="p-5 rounded-2xl border" style={{ backgroundColor: ins.bg, borderColor: `${ins.color}30` }}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xl">{ins.icon}</span>
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: ins.color }}>{ins.title}</span>
                          </div>
                          <p className="text-sm text-[var(--text2)] leading-relaxed">{ins.body}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          );
        })()}

        {currentPage === 'profitability' && (
          <motion.div key="profitability" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Profitability Analysis</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 pb-24">
              <div className="max-w-6xl mx-auto space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Net Profit Margin</div>
                    <div className="text-3xl font-bold text-[var(--accent)]">26.2%</div>
                    <div className="text-[var(--green)] text-[10px] mt-2 font-bold">↑ 3.8% from last month</div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Gross Profit</div>
                    <div className="text-3xl font-bold text-[var(--text)]">₹4.2L</div>
                    <div className="text-[var(--green)] text-[10px] mt-2 font-bold">↑ 12.4% from last month</div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Operating Expenses</div>
                    <div className="text-3xl font-bold text-[var(--red)]">₹1.8L</div>
                    <div className="text-[var(--red)] text-[10px] mt-2 font-bold">↓ 2.1% from last month</div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Break-even Point</div>
                    <div className="text-3xl font-bold text-[var(--blue)]">₹2.4L</div>
                    <div className="text-[var(--text3)] text-[10px] mt-2 font-bold">Target: ₹2.1L</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text3)] mb-8">Performance Spider Web</h3>
                    <div className="h-[350px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={profitabilityRadarData}>
                          <PolarGrid stroke="var(--border)" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text3)', fontSize: 10, fontWeight: 'bold' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                          <Radar
                            name="Current Performance"
                            dataKey="A"
                            stroke="var(--accent)"
                            fill="var(--accent)"
                            fillOpacity={0.5}
                          />
                          <Radar
                            name="Industry Benchmark"
                            dataKey="B"
                            stroke="var(--blue)"
                            fill="var(--blue)"
                            fillOpacity={0.3}
                          />
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px' }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', paddingTop: '20px' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-xs text-[var(--text3)] mt-6 text-center italic">
                      Your Net Margin and Operating Efficiency are currently outperforming industry benchmarks.
                    </p>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text3)] mb-6">Revenue vs Expenses</h3>
                      <div className="space-y-8">
                        <div className="space-y-3">
                          <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                            <span>Revenue</span>
                            <span>₹6,00,000</span>
                          </div>
                          <div className="h-4 bg-[var(--bg2)] rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '85%' }}
                              className="h-full bg-[var(--accent)]"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                            <span>Expenses</span>
                            <span>₹1,80,000</span>
                          </div>
                          <div className="h-4 bg-[var(--bg2)] rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '45%' }}
                              className="h-full bg-[var(--red)]"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 pt-6 border-t border-[var(--border)] grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-[10px] uppercase font-bold text-[var(--text3)]">ROI on Marketing</div>
                          <div className="text-xl font-bold text-[var(--green)]">4.2x</div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase font-bold text-[var(--text3)]">Customer LTV</div>
                          <div className="text-xl font-bold">₹12,400</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[var(--accent3)] border border-[var(--accent)]/20 p-8 rounded-3xl">
                      <h3 className="font-bold mb-4 flex items-center gap-2">
                        <Lightbulb size={20} className="text-[var(--accent)]" />
                        Strategic Insights
                      </h3>
                      <ul className="space-y-4 text-sm text-[var(--text2)]">
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[var(--accent)] text-white rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">1</div>
                          <p>Consolidate software subscriptions to save approximately ₹4,500 per month.</p>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[var(--accent)] text-white rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">2</div>
                          <p>Negotiate better rates with logistics providers based on your 12% volume increase.</p>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[var(--accent)] text-white rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">3</div>
                          <p>Focus marketing on 'Category A' products which have a 15% higher margin than average.</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'cashflow' && (
          <motion.div key="cashflow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-10">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Cash Flow Management</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 pb-24">
              <div className="max-w-6xl mx-auto space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Current Balance</div>
                    <div className="text-3xl font-bold">₹12,45,280</div>
                    <div className="text-[var(--green)] text-[10px] mt-2 font-bold">Safe to spend: ₹4.2L</div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Accounts Receivable</div>
                    <div className="text-3xl font-bold text-[var(--blue)]">₹3,15,000</div>
                    <div className="text-[var(--red)] text-[10px] mt-2 font-bold">₹45K Overdue</div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-3xl shadow-sm">
                    <div className="text-[var(--text3)] text-[10px] uppercase tracking-widest font-bold mb-2">Accounts Payable</div>
                    <div className="text-3xl font-bold text-[var(--red)]">₹1,82,000</div>
                    <div className="text-[var(--text3)] text-[10px] mt-2 font-bold">Due in 7 days: ₹82K</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text3)] mb-8">Cash Flow Forecast (Next 30 Days)</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { name: 'Week 1', balance: 1245000 },
                          { name: 'Week 2', balance: 1320000 },
                          { name: 'Week 3', balance: 1180000 },
                          { name: 'Week 4', balance: 1450000 },
                        ]}>
                          <defs>
                            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={(val) => `₹${val/100000}L`} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px' }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <Area type="monotone" dataKey="balance" stroke="var(--accent)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text3)] mb-8">Inflow vs Outflow Breakdown</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Week 1', inflow: 80000, outflow: 60000 },
                          { name: 'Week 2', inflow: 95000, outflow: 70000 },
                          { name: 'Week 3', inflow: 70000, outflow: 85000 },
                          { name: 'Week 4', inflow: 110000, outflow: 75000 },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text3)' }} tickFormatter={(val) => `₹${val/1000}K`} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '12px' }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                          <Bar dataKey="inflow" name="Inflow" fill="var(--green)" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="outflow" name="Outflow" fill="var(--red)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[var(--red-bg)] text-[var(--red)] rounded-full flex items-center justify-center shadow-inner"><AlertCircle size={24} /></div>
                      <div>
                        <div className="font-bold">Overdue Receivables</div>
                        <div className="text-xs text-[var(--text3)]">3 invoices are overdue by more than 15 days.</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-[var(--text)] text-[var(--bg)] rounded-xl text-xs font-bold hover:scale-105 transition-transform">View All</button>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[var(--accent3)] text-[var(--accent)] rounded-full flex items-center justify-center shadow-inner"><TrendingUp size={24} /></div>
                      <div>
                        <div className="font-bold">Cash Runway</div>
                        <div className="text-xs text-[var(--text3)]">Based on current burn rate, runway is 8.4 months.</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-[var(--border)] rounded-xl text-xs font-bold hover:bg-[var(--bg2)] transition-colors">Details</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'growth' && (
          <motion.div key="growth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Growth Trends</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-5xl mx-auto">
                <div className="mb-10">
                  <h2 className="editorial-h1 text-3xl mb-2">Business Performance</h2>
                  <p className="text-[var(--text2)]">Track changes in revenue, expenses, and profit to predict future growth.</p>
                </div>
                <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm mb-10">
                  <h3 className="font-bold mb-8">Revenue Growth (Last 6 Months)</h3>
                  <div className="h-64 flex items-end gap-4">
                    {[30, 45, 40, 65, 80, 95].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
                        <div className="w-full bg-gradient-to-t from-[var(--accent3)] to-[var(--accent)] rounded-t-xl transition-all hover:scale-105" style={{ height: `${h}%` }} />
                        <div className="text-[10px] text-[var(--text3)] font-bold">Month {i+1}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="font-bold mb-4">Growth Patterns</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-[var(--bg2)] rounded-xl">
                        <span className="text-sm font-medium">Revenue Increase</span>
                        <span className="text-[var(--green)] font-bold">+18.4%</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-[var(--bg2)] rounded-xl">
                        <span className="text-sm font-medium">Expense Decline</span>
                        <span className="text-[var(--green)] font-bold">-4.2%</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-[var(--bg2)] rounded-xl">
                        <span className="text-sm font-medium">Profit Growth</span>
                        <span className="text-[var(--green)] font-bold">+22.6%</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--text)] text-[var(--bg)] p-8 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="editorial-serif text-2xl mb-4">Future Prediction</h3>
                      <p className="text-sm opacity-80 leading-relaxed mb-6">Based on current trends, we predict a 12% revenue growth in the next quarter. Your cash reserves are sufficient to support this expansion.</p>
                      <button className="px-6 py-3 bg-[var(--accent)] text-white rounded-full text-xs font-bold hover:bg-white hover:text-[var(--text)] transition-all">View Detailed Forecast</button>
                    </div>
                    <Sparkles className="absolute -right-10 -bottom-10 opacity-10" size={180} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'goalseek' && (
          <motion.div key="goalseek" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Goal Seek Analysis</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-4xl mx-auto">
                <div className="mb-10 text-center">
                  <h2 className="editorial-h1 text-4xl mb-3">Set Your Strategic Targets</h2>
                  <p className="text-[var(--text2)]">Define your objectives, and our AI will calculate the precise requirements to reach them.</p>
                </div>
                <div className="bg-[var(--surface)] border border-[var(--border)] p-10 rounded-[32px] shadow-xl mb-10">
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--text3)]">Target Monthly Profit</label>
                        <div className="flex items-center gap-4">
                          <span className="text-3xl font-bold text-[var(--accent)]">₹</span>
                          <input type="number" className="flex-1 bg-[var(--bg2)] border-b-2 border-[var(--border)] p-4 text-3xl font-bold focus:border-[var(--accent)] focus:outline-none transition-all" placeholder="5,00,000" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--text3)]">Primary Priority</label>
                        <select className="w-full p-4 bg-[var(--bg2)] border border-[var(--border)] rounded-xl text-sm font-bold focus:border-[var(--accent)] outline-none transition-all">
                          <option>Maximize Revenue</option>
                          <option>Minimize Expenses</option>
                          <option>Improve Efficiency</option>
                          <option>Market Expansion</option>
                          <option>Customer Retention</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--text3)]">Time Horizon</label>
                        <div className="flex gap-2">
                          {['3 Months', '6 Months', '1 Year'].map(t => (
                            <button key={t} className="flex-1 py-3 border border-[var(--border)] rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-white transition-all">{t}</button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--text3)]">Risk Tolerance</label>
                        <div className="flex gap-2">
                          {['Low', 'Medium', 'High'].map(r => (
                            <button key={r} className="flex-1 py-3 border border-[var(--border)] rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-white transition-all">{r}</button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-[var(--text3)]">Additional Requirements & Constraints</label>
                      <textarea className="w-full h-32 p-4 bg-[var(--bg2)] border border-[var(--border)] rounded-2xl text-sm focus:border-[var(--accent)] outline-none transition-all resize-none" placeholder="e.g. Must maintain current staff levels, marketing budget capped at ₹50k..."></textarea>
                    </div>

                    <button className="w-full py-5 bg-[var(--text)] text-[var(--bg)] rounded-2xl font-bold text-lg hover:bg-[var(--accent)] transition-all shadow-lg flex items-center justify-center gap-3">
                      <Sparkles size={20} />
                      Calculate Strategic Path
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text3)] mb-6">Required Adjustments</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Sales Volume', val: '+24.5%', color: 'var(--green)' },
                        { label: 'Avg Order Value', val: '+₹120', color: 'var(--blue)' },
                        { label: 'Marketing Spend', val: '+₹15,000', color: 'var(--accent)' },
                        { label: 'Operational Costs', val: '-8.2%', color: 'var(--red)' }
                      ].map((adj, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-[var(--bg2)] rounded-xl border border-[var(--border)]">
                          <span className="text-sm font-medium">{adj.label}</span>
                          <span className="font-bold" style={{ color: adj.color }}>{adj.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[var(--text)] text-[var(--bg)] p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col justify-between">
                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">AI Prediction</div>
                      <h3 className="editorial-serif text-3xl mb-4 leading-tight">Probability of Success: <span className="text-[var(--accent)]">84%</span></h3>
                      <p className="text-sm opacity-80 leading-relaxed mb-8">Based on your historical data and current market trends, this goal is highly achievable if you focus on increasing order frequency among existing customers.</p>
                    </div>
                    <button className="relative z-10 w-full py-4 bg-[var(--accent)] text-white rounded-xl text-xs font-bold hover:bg-white hover:text-[var(--text)] transition-all uppercase tracking-widest">Download Detailed Roadmap</button>
                    <Sparkles className="absolute -right-10 -bottom-10 opacity-10" size={180} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'compare' && (
          <motion.div key="compare" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Comparison</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h2 className="editorial-h1 text-3xl mb-2">Side-by-Side Analysis</h2>
                    <p className="text-[var(--text2)]">Compare financial performance across different periods or categories.</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-xs font-bold">This Month</button>
                    <button className="px-4 py-2 bg-[var(--accent3)] text-[var(--accent)] border border-[var(--accent2)] rounded-lg text-xs font-bold">vs Last Month</button>
                  </div>
                </div>
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[var(--bg2)]">
                        <th className="p-6 text-xs uppercase tracking-widest font-bold text-[var(--text3)]">Metric</th>
                        <th className="p-6 text-xs uppercase tracking-widest font-bold text-[var(--text3)]">This Period</th>
                        <th className="p-6 text-xs uppercase tracking-widest font-bold text-[var(--text3)]">Last Period</th>
                        <th className="p-6 text-xs uppercase tracking-widest font-bold text-[var(--text3)]">Difference</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {[
                        { m: 'Total Revenue', t: '₹6,45,000', l: '₹5,80,000', d: '+11.2%', p: true },
                        { m: 'Total Expenses', t: '₹2,10,000', l: '₹2,15,000', d: '-2.3%', p: true },
                        { m: 'Net Profit', t: '₹4,35,000', l: '₹3,65,000', d: '+19.1%', p: true },
                        { m: 'Customer Acquisition', t: '₹450', l: '₹520', d: '-13.4%', p: true },
                        { m: 'Average Order Value', t: '₹1,250', l: '₹1,180', d: '+5.9%', p: true }
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-[var(--bg2)] transition-colors">
                          <td className="p-6 font-bold text-sm">{row.m}</td>
                          <td className="p-6 text-sm">{row.t}</td>
                          <td className="p-6 text-sm">{row.l}</td>
                          <td className={`p-6 text-sm font-bold ${row.d.startsWith('+') ? 'text-[var(--green)]' : 'text-[var(--red)]'}`}>{row.d}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'financials' && (
          <motion.div key="financials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">Financial Overview</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                  {[
                    { l: 'Revenue', v: '₹8.4L', c: 'var(--accent)' },
                    { l: 'Expenses', v: '₹3.1L', c: 'var(--red)' },
                    { l: 'Profit', v: '₹5.3L', c: 'var(--green)' },
                    { l: 'Balance', v: '₹12.4L', c: 'var(--blue)' }
                  ].map(k => (
                    <div key={k.l} className="bg-[var(--surface)] border border-[var(--border)] p-6 rounded-2xl shadow-sm">
                      <div className="text-[10px] uppercase font-bold text-[var(--text3)] mb-1">{k.l}</div>
                      <div className="text-2xl font-bold" style={{ color: k.c }}>{k.v}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-8 mb-10">
                  <h3 className="font-bold mb-6">Monthly Financial Summary</h3>
                  <div className="space-y-6">
                    {[
                      { l: 'Product Sales', v: '₹5,20,000', p: 65 },
                      { l: 'Services', v: '₹2,10,000', p: 25 },
                      { l: 'Other Income', v: '₹80,000', p: 10 }
                    ].map(item => (
                      <div key={item.l}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium">{item.l}</span>
                          <span className="font-bold">{item.v}</span>
                        </div>
                        <div className="h-2.5 bg-[var(--bg2)] rounded-full overflow-hidden">
                          <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: `${item.p}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-8">
                  <h3 className="font-bold mb-6">Key Performance Indicators</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">Burn Rate</div>
                      <div className="text-xl font-bold">₹45K/mo</div>
                    </div>
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">Runway</div>
                      <div className="text-xl font-bold">18 Months</div>
                    </div>
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">CAC</div>
                      <div className="text-xl font-bold">₹840</div>
                    </div>
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">LTV</div>
                      <div className="text-xl font-bold">₹12,500</div>
                    </div>
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">Churn</div>
                      <div className="text-xl font-bold">2.4%</div>
                    </div>
                    <div>
                      <div className="text-[var(--text3)] text-[10px] font-bold uppercase mb-1">ROI</div>
                      <div className="text-xl font-bold">340%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page active bg-[var(--bg)]">
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
              <button className="w-9 h-9 bg-[var(--bg2)] border border-[var(--border)] rounded-lg flex items-center justify-center text-lg text-[var(--text2)] hover:bg-[var(--accent3)] hover:text-[var(--accent)] transition-all" onClick={() => navigate('home')}>
                <ArrowLeft size={18} />
              </button>
              <div className="editorial-serif text-2xl font-bold">My Profile</div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-3xl mx-auto">
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[32px] p-10 shadow-xl mb-8 text-center">
                  <div className="w-32 h-32 bg-gradient-to-tr from-[var(--accent)] to-[var(--gold)] rounded-full mx-auto mb-6 flex items-center justify-center text-5xl font-bold text-white shadow-lg">P</div>
                  <h2 className="editorial-serif text-3xl font-bold mb-1">Palak Mehta</h2>
                  <p className="text-[var(--text3)] font-medium mb-6">{userEmail}</p>
                  <div className="flex justify-center gap-3">
                    <span className="px-4 py-1.5 bg-[var(--accent3)] text-[var(--accent)] rounded-full text-[10px] font-bold uppercase tracking-widest border border-[var(--accent2)]">Pro Member</span>
                    <span className="px-4 py-1.5 bg-[var(--green-bg)] text-[var(--green)] rounded-full text-[10px] font-bold uppercase tracking-widest border border-[var(--green)]/20">Verified</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                      <Briefcase size={18} className="text-[var(--accent)]" />
                      Business Details
                    </h3>
                    <div className="space-y-5">
                      <div>
                        <div className="text-[10px] font-bold text-[var(--text3)] uppercase mb-1">Domain</div>
                        <div className="text-sm font-medium">{domain}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[var(--text3)] uppercase mb-1">Company Name</div>
                        <div className="text-sm font-medium">Finnovo Tech Pvt Ltd</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-[var(--text3)] uppercase mb-1">GST Number</div>
                        <div className="text-sm font-medium">27AAACF1234A1Z5</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                      <Settings size={18} className="text-[var(--accent)]" />
                      Account Settings
                    </h3>
                    <div className="space-y-4">
                      <button className="w-full flex items-center justify-between p-3 bg-[var(--bg2)] rounded-xl text-sm font-medium hover:bg-[var(--accent3)] transition-all">
                        Edit Profile <ChevronRight size={14} />
                      </button>
                      <button className="w-full flex items-center justify-between p-3 bg-[var(--bg2)] rounded-xl text-sm font-medium hover:bg-[var(--accent3)] transition-all">
                        Change Password <ChevronRight size={14} />
                      </button>
                      <button className="w-full flex items-center justify-between p-3 bg-[var(--bg2)] rounded-xl text-sm font-medium hover:bg-[var(--accent3)] transition-all">
                        Notification Settings <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-[var(--text)] text-[var(--bg)] p-8 rounded-[32px] shadow-xl relative overflow-hidden">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                      <h3 className="editorial-serif text-2xl font-bold mb-2">Pro Subscription</h3>
                      <p className="text-sm opacity-70 mb-4">Your plan renews on April 24, 2026. Enjoy unlimited AI insights and market reports.</p>
                      <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-[var(--bg)] text-[var(--text)] rounded-full text-xs font-bold">Manage Billing</div>
                        <div className="text-xs font-medium opacity-60">₹1,499 / month</div>
                      </div>
                    </div>
                    <div className="w-32 h-32 bg-[var(--accent)] rounded-2xl flex items-center justify-center rotate-12 shadow-2xl">
                      <CreditCard size={48} className="text-white -rotate-12" />
                    </div>
                  </div>
                  <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full" />
                </div>

                <div className="mt-8 bg-[var(--surface)] border border-[var(--border)] p-8 rounded-3xl shadow-sm">
                  <h3 className="font-bold mb-6 flex items-center gap-2">
                    <Zap size={18} className="text-[var(--accent)]" />
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {[
                      { action: 'Login from New Device', time: '2 hours ago', location: 'Mumbai, IN' },
                      { action: 'Password Changed', time: '3 days ago', location: 'Mumbai, IN' },
                      { action: 'Subscription Renewed', time: '1 month ago', location: 'System' }
                    ].map((act, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
                        <div>
                          <div className="text-sm font-bold">{act.action}</div>
                          <div className="text-[10px] text-[var(--text3)] uppercase font-bold tracking-widest">{act.location}</div>
                        </div>
                        <div className="text-xs text-[var(--text3)]">{act.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setIsDrawerOpen(false)}
            />
            <motion.div 
              initial={{ x: '-105%' }}
              animate={{ x: 0 }}
              exit={{ x: '-105%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-3/4 max-w-[340px] bg-[var(--surface)] z-[60] border-r border-[var(--border)] flex flex-col"
            >
              <div className="p-8 pb-5 border-b border-[var(--border)]">
                <div className="editorial-h1 text-3xl tracking-widest mb-1">F<span className="text-[var(--accent)]">i</span>nnovo</div>
                <div className="text-xs text-[var(--text3)]">Ravi Mehta · Food & Beverage</div>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {[
                  { icon: <Plus size={18} />, label: 'Add Transaction', page: 'transaction' as Page },
                  { icon: <Newspaper size={18} />, label: 'News', page: 'news' as Page },
                  { icon: <Bot size={18} />, label: 'Chatbot', page: 'chatbot' as Page },
                  { icon: <TrendingUp size={18} />, label: 'Market Analysis', page: 'market' as Page },
                  { icon: <ClipboardList size={18} />, label: 'Monthly Summary', page: 'summary' as Page },
                  { icon: <Target size={18} />, label: 'Goal Tracking', page: 'goals' as Page },
                  { icon: <Lightbulb size={18} />, label: 'Insight Cards', page: 'insights' as Page }
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center gap-3.5 p-3.5 rounded-lg text-sm font-medium text-[var(--text2)] hover:bg-[var(--bg2)] hover:text-[var(--text)] transition-all" onClick={() => navigate(item.page)}>
                    <div className="w-9 h-9 bg-[var(--bg2)] rounded-lg flex items-center justify-center text-lg">{item.icon}</div>
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="p-4 border-t border-[var(--border)]">
                <button className="w-full flex items-center gap-2.5 p-2 text-sm text-[var(--text3)] hover:text-[var(--red)] hover:bg-[var(--red-bg)] rounded-lg transition-all" onClick={() => navigate('landing')}>
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] flex items-start justify-center pt-20 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div 
              initial={{ y: -20, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -20, scale: 0.95 }}
              className="w-full max-w-2xl bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-[var(--border)] flex items-center gap-4">
                <Search className="text-[var(--text3)]" size={20} />
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Search transactions, goals, news..." 
                  className="flex-1 bg-transparent border-none outline-none text-lg font-medium placeholder:text-[var(--text3)]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="px-2 py-1 bg-[var(--bg2)] rounded text-[10px] font-bold text-[var(--text3)] uppercase tracking-widest">ESC</div>
              </div>
              
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {searchQuery.length > 0 ? (
                  <div className="space-y-1">
                    <div className="px-3 py-2 text-[10px] font-bold text-[var(--text3)] uppercase tracking-widest">Search Results</div>
                    {[
                      { title: 'Recent Transactions', items: transactions.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())) },
                      { title: 'Financial Goals', items: [
                        { name: 'Expansion Fund', status: 'In Progress' },
                        { name: 'Emergency Reserve', status: 'Completed' }
                      ].filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase())) }
                    ].map(section => section.items.length > 0 && (
                      <div key={section.title} className="mb-4">
                        <div className="px-3 py-2 text-[10px] font-bold text-[var(--accent)] uppercase tracking-widest bg-[var(--accent3)]/30 rounded-lg mb-1">{section.title}</div>
                        {section.items.map((item: any, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 hover:bg-[var(--bg2)] rounded-xl cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[var(--bg2)] flex items-center justify-center group-hover:bg-[var(--accent3)] transition-colors">
                                {section.title.includes('Transactions') ? <ArrowRightLeft size={14} /> : <Target size={14} />}
                              </div>
                              <div>
                                <div className="text-sm font-bold">{item.name}</div>
                                <div className="text-[10px] text-[var(--text3)]">{item.date || item.status}</div>
                              </div>
                            </div>
                            <ChevronRight size={14} className="text-[var(--text3)] group-hover:text-[var(--accent)] transition-colors" />
                          </div>
                        ))}
                      </div>
                    ))}
                    {searchQuery.length > 0 && transactions.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                      <div className="p-8 text-center text-[var(--text3)]">
                        <div className="text-sm font-bold mb-1">No results found for "{searchQuery}"</div>
                        <div className="text-xs">Try searching for something else.</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="px-3 py-2 text-[10px] font-bold text-[var(--text3)] uppercase tracking-widest mb-2">Quick Actions</div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Add Transaction', icon: <Plus size={14} />, page: 'transaction' },
                        { label: 'View Insights', icon: <Zap size={14} />, page: 'insights' },
                        { label: 'Market Analysis', icon: <BarChart3 size={14} />, page: 'market' },
                        { label: 'AI Chatbot', icon: <Sparkles size={14} />, page: 'chatbot' }
                      ].map(action => (
                        <div 
                          key={action.label} 
                          className="flex items-center gap-3 p-3 bg-[var(--bg2)]/50 border border-[var(--border)] rounded-xl hover:border-[var(--accent)] hover:bg-[var(--accent3)] transition-all cursor-pointer"
                          onClick={() => { navigate(action.page as Page); setIsSearchOpen(false); }}
                        >
                          <div className="w-8 h-8 rounded-lg bg-[var(--surface)] flex items-center justify-center text-[var(--accent)] shadow-sm">
                            {action.icon}
                          </div>
                          <div className="text-xs font-bold">{action.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-3 bg-[var(--bg2)]/50 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-bold text-[var(--text3)] uppercase tracking-widest">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded shadow-sm">↑↓</span> Navigate</div>
                  <div className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded shadow-sm">ENTER</span> Select</div>
                </div>
                <div className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded shadow-sm">ESC</span> Close</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

