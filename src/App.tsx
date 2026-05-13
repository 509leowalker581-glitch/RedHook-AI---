import React, { useState, useEffect, useRef } from 'react';
import { 
  Upload, 
  Zap, 
  History, 
  Download, 
  HelpCircle, 
  Settings, 
  Play, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Sparkles,
  Search,
  Layout,
  MessageSquare,
  AlertCircle,
  Video,
  Image as ImageIcon,
  CheckCircle,
  Share2,
  UserPlus,
  RefreshCw,
  Link2,
  X,
  Plus,
  Filter,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  FileText,
  Clock,
  ExternalLink,
  ChevronDown,
  Menu,
  MoreVertical,
  Heart,
  Bookmark,
  PlusSquare,
  User,
  Check,
  LineChart,
  Package,
  BookOpen,
  PieChart,
  Edit2,
  Edit3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { RichEditor } from './RichEditor';

// --- Types ---

type AccountStatus = 'disconnected' | 'connecting' | 'connected';
type AppState = 'idle' | 'processing' | 'result';
type View = 'home' | 'history' | 'help' | 'export' | 'demo' | 'lab';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface FileItem {
  id: string;
  file: File;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
}

interface SyncData {
  posts: number;
  avgLikes: string;
  style: string;
  niche: string;
  topHooks: string[];
}

interface StrategyWeight {
  id: string;
  label: string;
  sideA: string;
  sideB: string;
  value: number; // 0 to 100
}

interface CoreAnchor {
  id: string;
  label: string;
  active: boolean;
}

interface AnalysisResult {
  hooks: { id: string, title: string, content: string, impact: number, color: string }[];
  caption: string;
  tags: string[];
}

// --- Icons & Assets ---

const BrandLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <div className={`${className} bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20`}>
    <Zap className="text-white w-2/3 h-2/3 fill-current" />
  </div>
);

const ToastContainer = ({ toasts }: { toasts: ToastMessage[] }) => (
  <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 pointer-events-none">
    <AnimatePresence>
      {toasts.map(t => (
        <motion.div 
          key={t.id} 
          initial={{ y: -50, opacity: 0, scale: 0.9 }} 
          animate={{ y: 0, opacity: 1, scale: 1 }} 
          exit={{ y: -50, opacity: 0, scale: 0.9 }} 
          className={`px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 pointer-events-auto ${
            t.type === 'error' ? 'bg-[#FC354C] text-white' : 
            t.type === 'success' ? 'bg-[#00D49C] text-white' : 
            'bg-slate-900 text-white'
          }`}
        >
           {t.type === 'error' && <AlertCircle className="w-4 h-4" />}
           {t.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
           {t.type === 'info' && <AlertCircle className="w-4 h-4 text-white/50" />}
           <span className="text-sm font-bold tracking-wide">{t.message}</span>
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);

// --- Components ---

const Navbar = ({ status, onConnect, currentView, setView }: { 
  status: AccountStatus, 
  onConnect: () => void, 
  currentView: View, 
  setView: (v: View) => void 
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '工作台', view: 'home' as View },
    { name: '创作者实验室', view: 'lab' as View },
    { name: '历史记录', view: 'history' as View },
    { name: '导出中心', view: 'export' as View },
    { name: '产品演示', view: 'demo' as View },
    { name: '帮助中心', view: 'help' as View },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-500 ${scrolled ? 'h-16 bg-white/90 glass-card border-b border-slate-100' : 'h-24 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        <button onClick={() => setView('home')} className="flex items-center gap-3 group">
          <BrandLogo className={scrolled ? "w-8 h-8" : "w-10 h-10"} />
          <span className={`font-display font-bold tracking-tighter text-slate-900 transition-all ${scrolled ? 'text-xl' : 'text-2xl'}`}>
            RedHook<span className="text-brand">AI</span>
          </span>
        </button>
        
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map(item => (
            <button 
              key={item.view} 
              onClick={() => setView(item.view)} 
              className={`text-sm font-bold transition-all relative group ${currentView === item.view ? 'text-brand' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {item.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand transition-all ${currentView === item.view ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            {status === 'connected' ? (
              <div className="flex items-center gap-3 bg-white border border-slate-100 pl-4 pr-1 py-1 rounded-full shadow-sm premium-shadow">
                <span className="text-xs font-bold text-slate-900">@一只小阿白</span>
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-brand/10">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" alt="avatar" className="w-full h-full object-cover" />
                </div>
              </div>
            ) : (
              <button 
                onClick={onConnect}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-brand bg-brand/[0.04] hover:bg-brand/10 rounded-full border border-brand/20 transition-all"
              >
                <Link2 className="w-4 h-4" />
                连接账号
              </button>
            )}
          </div>
          <button className="lg:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 shadow-2xl lg:hidden flex flex-col gap-4"
          >
            {navItems.map(item => (
              <button 
                key={item.view} 
                onClick={() => { setView(item.view); setMobileMenuOpen(false); }}
                className="text-lg font-bold text-slate-900 py-4 border-b border-slate-50 text-left"
              >
                {item.name}
              </button>
            ))}
            <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold mt-2">连接小红书账号</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-48 pb-32 overflow-hidden bg-[#FCFAF8]">
    {/* Spatial Decorative Layers */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/[0.03] blur-[140px] rounded-full -translate-y-1/2 translate-x-1/4 -z-10" 
    />
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 0.5 }}
      className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-500/[0.02] blur-[120px] rounded-full translate-y-1/3 -translate-x-1/4 -z-10" 
    />
    
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-7"
      >
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-slate-100 rounded-full mb-10 shadow-sm inner-glow"
        >
          <Sparkles className="w-4 h-4 text-brand" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.25em]">Precision Content Engine</span>
        </motion.div>
        
        <h1 className="text-6xl md:text-[5.5rem] font-display font-bold text-slate-900 leading-[0.9] mb-10 tracking-tighter text-balance">
          内容即决策<br />
          <span className="text-brand inline-block relative">
            让爆款有迹可循
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute -bottom-1 left-0 h-3 bg-brand/5 -z-10 rounded-full"
            />
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-xl leading-relaxed font-medium">
          赋能小红书创作者：通过 AI 语义视觉引擎锚定爆款瞬时钩子，同步您的创作 DNA，让每一条素材都精准击穿公域流量。
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5">
          <a href="#workspace" className="group relative px-12 py-6 bg-slate-900 text-white rounded-[2rem] font-bold text-lg shadow-2xl transition-all hover:bg-black active:scale-95 overflow-hidden">
            <span className="relative z-10 flex items-center gap-4">
              立即投喂素材 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <motion.div 
              className="absolute inset-0 bg-brand/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
            />
          </a>
          <button className="px-10 py-6 bg-white border border-slate-100 text-slate-900 rounded-[2rem] font-bold text-lg shadow-sm hover:shadow-xl hover:border-brand/20 transition-all active:scale-95">
            观看产品演示
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-5 relative perspective-1000 hidden lg:block"
      >
        <div className="relative z-10 glass-card rounded-[4rem] p-10 border border-white/60 shadow-2xl">
          <div className="space-y-10">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                 {[1,2,3].map(i => <div key={i} className="w-3 h-3 rounded-full bg-slate-100" />)}
              </div>
              <div className="px-3 py-1 bg-slate-50 rounded-lg text-[9px] font-mono font-bold text-slate-400">LOG_LEVEL: NEURAL</div>
            </div>
            
            <div className="space-y-6">
              <div className="h-14 bg-slate-50 rounded-2xl flex items-center px-6 gap-4">
                 <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                 <div className="h-1.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full bg-brand shadow-[0_0_15px_rgba(252,53,76,0.4)]"
                    />
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 {[1,2].map(i => (
                    <div key={i} className="h-24 bg-white border border-slate-50 rounded-3xl shadow-sm flex items-center justify-center">
                       <div className="space-y-2 w-1/2">
                          <div className="h-1.5 w-full bg-slate-50 rounded-full" />
                          <div className="h-1.5 w-2/3 bg-slate-50 rounded-full" />
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Accents */}
        <motion.div 
          animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-12 -right-8 p-6 bg-white shadow-2xl rounded-[2rem] border border-slate-50 hidden xl:block"
        >
          <Sparkles className="w-10 h-10 text-brand" />
        </motion.div>
        
        <motion.div 
          animate={{ y: [15, -15, 15], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-10 -left-12 p-8 bg-slate-900 text-white shadow-2xl rounded-[2.5rem] hidden xl:block"
        >
          <BarChart3 className="w-8 h-8 text-brand" />
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const UserPersona = ({ 
  status, 
  syncData, 
  onConnect, 
  onDisconnect,
  showToast,
  setSyncData,
  setAccountStatus
}: { 
  status: AccountStatus, 
  syncData: SyncData | null, 
  onConnect: () => void, 
  onDisconnect: () => void,
  showToast: (msg: string, type?: 'success'|'error'|'info') => void,
  setSyncData: (data: SyncData) => void,
  setAccountStatus: (status: AccountStatus) => void
}) => {
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    followers: '',
    freq: '',
    niche: '',
    style: ''
  });

  const handleManualSubmit = () => {
    if (!manualForm.followers || !manualForm.freq || !manualForm.niche || !manualForm.style) {
      showToast('请完整填写基础维度，以便精准校对特征', 'error');
      return;
    }
    setShowManualModal(false);
    setAccountStatus('connecting');
    setTimeout(() => {
      setSyncData({
        posts: parseInt(manualForm.freq) * 4 || 120, // rough calc
        avgLikes: parseInt(manualForm.followers) > 10000 ? '5,000+' : '500+',
        style: manualForm.style,
        niche: manualForm.niche,
        topHooks: ['最新干货笔记...', '别怪我没告诉你！', '今天这篇纯干货', '实测好用推荐']
      });
      setAccountStatus('connected');
      showToast('DNA 画像已生成完毕', 'success');
    }, 1500);
  };

  if (status === 'disconnected') {
    return (
      <div className="relative group overflow-hidden bg-white border border-slate-100 rounded-[4rem] p-12 lg:p-24 shadow-sm hover:shadow-2xl transition-all duration-700 premium-shadow">
        
        {/* Manual Modal Overlay */}
        <AnimatePresence>
          {showManualModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                onClick={() => setShowManualModal(false)}
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative bg-white rounded-[3rem] p-12 shadow-2xl w-full max-w-lg mx-4 z-10 space-y-8 overflow-y-auto max-h-[90vh]"
              >
                <div className="flex items-center justify-between">
                   <h3 className="text-2xl font-display font-bold">手动构建 DNA</h3>
                   <button onClick={() => setShowManualModal(false)} className="w-10 h-10 bg-slate-50 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                     <X className="w-5 h-5" />
                   </button>
                </div>
                
                <div className="space-y-5">
                   <div className="space-y-2">
                     <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2">粉丝量级预估</label>
                     <input 
                       type="text" 
                       placeholder="如：1.2万" 
                       value={manualForm.followers}
                       onChange={e => setManualForm({...manualForm, followers: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand/10 focus:border-brand/40"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2">月均发文频率</label>
                     <input 
                       type="text" 
                       placeholder="如：12次/月" 
                       value={manualForm.freq}
                       onChange={e => setManualForm({...manualForm, freq: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand/10 focus:border-brand/40"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2">核心品类</label>
                     <input 
                       type="text" 
                       placeholder="如：美妆评测 / 效率工具" 
                       value={manualForm.niche}
                       onChange={e => setManualForm({...manualForm, niche: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand/10 focus:border-brand/40"
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2">目标人设感</label>
                     <input 
                       type="text" 
                       placeholder="如：真诚耿直 / 专业背书" 
                       value={manualForm.style}
                       onChange={e => setManualForm({...manualForm, style: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand/10 focus:border-brand/40"
                     />
                   </div>
                </div>

                <button 
                  onClick={handleManualSubmit}
                  className="w-full py-5 bg-brand text-white rounded-full font-bold shadow-lg hover:shadow-brand/30 transition-all active:scale-95"
                >
                  确立画像
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="absolute top-1/2 right-0 -translate-y-1/2 p-20 text-slate-50 opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none -mr-20">
           <UserPlus className="w-[450px] h-[450px]" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-10 shadow-sm"
          >
            <Link2 className="w-4 h-4 text-slate-400" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Neural Style Sync</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
            同步账号画像 <br/>
            <span className="text-brand">唤醒您的创作 DNA</span>
          </h2>
          
          <p className="text-slate-500 text-xl mb-12 leading-relaxed font-medium">
            通过分析您的历史爆款，RedHook AI 将自动对齐您的语言节奏、幽默感与选品偏好。生成的结果将不再是冰冷的 AI 文案，而是您的“数字化分身”。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 items-center max-w-2xl">
             <div className="relative flex-1 w-full group/input z-0">
                <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within/input:text-brand transition-colors" />
                <input 
                  type="text" 
                  placeholder="输入小红书账号 ID 或 主页链接" 
                  className="w-full bg-slate-50 border-slate-100 border-2 rounded-[2.5rem] pl-16 pr-8 py-6 text-lg font-bold focus:outline-none focus:ring-8 focus:ring-brand/[0.03] focus:border-brand/40 focus:bg-white transition-all shadow-inner"
                />
             </div>
             <button 
              onClick={onConnect}
              className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white rounded-[2.5rem] font-bold text-lg hover:bg-black transition-all shadow-2xl active:scale-95 whitespace-nowrap"
             >
                深度提取
             </button>
             <button 
              onClick={() => setShowManualModal(true)}
              className="w-full sm:w-auto px-10 py-6 bg-white border-2 border-slate-100 text-slate-600 rounded-[2.5rem] font-bold text-lg hover:border-slate-300 hover:text-slate-900 transition-all active:scale-95 whitespace-nowrap"
             >
                手动构建
             </button>
          </div>
          
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100" />
               ))}
            </div>
            <p className="text-[13px] font-bold text-slate-400">已为 12,049+ 位头部创作者完成风格对齐</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'connecting') {
    return (
      <div className="bg-slate-900 rounded-[4rem] p-24 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="w-32 h-32 relative mb-12 mx-auto">
            <div className="absolute inset-0 border-[6px] border-white/5 rounded-full" />
            <motion.div 
              className="absolute inset-0 border-[6px] border-brand rounded-full border-t-transparent shadow-[0_0_30px_rgba(252,53,76,0.3)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            />
            <RefreshCw className="absolute inset-0 m-auto w-12 h-12 text-brand animate-pulse" />
          </div>
          <h3 className="text-4xl font-display font-medium text-white mb-6">解析创作 DNA...</h3>
          <div className="font-mono text-xs text-white/30 uppercase tracking-[0.4em] space-y-3">
            <p className="animate-pulse">FETCH_ENDPOINT: /xhs/v2/profile</p>
            <p className="opacity-50">ANALYZING_HOOKS_01..12</p>
            <p className="opacity-30">WEIGHTING_STYLE_TRANSFORM</p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand/5 to-transparent pointer-events-none" />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-slate-100 rounded-[4rem] overflow-hidden shadow-2xl premium-shadow"
    >
      <div className="bg-[#FAF9F6] px-12 py-12 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center gap-8">
          <div className="relative group">
            <div className="w-28 h-28 rounded-[3rem] border-4 border-white shadow-2xl overflow-hidden bg-white shrink-0 transition-transform group-hover:scale-105 duration-500">
               <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=60" alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-brand rounded-2xl flex items-center justify-center text-white shadow-2xl border-4 border-white">
               <Sparkles className="w-6 h-6 fill-current" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <h3 className="text-3xl font-display font-bold text-slate-900 tracking-tight">@一只小阿白</h3>
              <div className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-xl tracking-[0.2em] uppercase">Verified DNA</div>
            </div>
            <p className="text-slate-500 font-medium text-lg">
              赛道：精致生活 • 已提取 <span className="text-brand font-bold">{syncData?.posts}</span> 个爆款特征
            </p>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={onConnect} className="flex items-center gap-3 px-8 py-4 bg-white border border-slate-100 rounded-[1.5rem] font-bold text-slate-900 hover:border-brand/40 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
             <RefreshCw className="w-5 h-5" /> 刷新画像
           </button>
           <button onClick={onDisconnect} className="p-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-slate-400 hover:text-red-500 transition-all hover:bg-red-50 group active:scale-95">
             <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
           </button>
        </div>
      </div>

      <div className="p-14 lg:p-20 grid grid-cols-1 md:grid-cols-12 gap-20">
        <div className="md:col-span-5 space-y-12">
           <div className="space-y-10">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em] flex items-center gap-4">
                <div className="w-8 h-[1px] bg-slate-100" /> 核心数据索引
              </h4>
              <div className="space-y-6">
                 {[
                   { label: '视觉色彩 DNA', value: '暖调 / 胶片感 / 高对比', color: 'bg-orange-500/[0.04] text-orange-600' },
                   { label: '语言节奏感', value: '感性叙述 / 极致利他', color: 'bg-brand/[0.04] text-brand' },
                   { label: '粉丝互动倾向', value: '高收藏 / 深度评论控', color: 'bg-blue-500/[0.04] text-blue-600' }
                 ].map((item, i) => (
                   <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col gap-3 group"
                   >
                     <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{item.label}</span>
                     <span className={`inline-block px-6 py-4 rounded-[1.5rem] text-[15px] font-bold border border-transparent group-hover:border-slate-100 transition-all ${item.color}`}>{item.value}</span>
                   </motion.div>
                 ))}
              </div>
           </div>
        </div>

        <div className="md:col-span-7 space-y-12">
           <div className="space-y-10">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em] flex items-center gap-4">
                <div className="w-8 h-[1px] bg-slate-100" /> 历史爆款切片 (学习源)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {syncData?.topHooks.map((hook, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="p-8 bg-slate-50/50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:border-brand/30 hover:shadow-xl transition-all cursor-default relative overflow-hidden"
                  >
                    <p className="text-base font-bold text-slate-700 leading-relaxed italic relative z-10">
                       “{hook}”
                    </p>
                    <div className="absolute top-0 right-0 p-4 text-brand/5 group-hover:text-brand/10 transition-colors">
                       <MessageSquare className="w-12 h-12 rotate-12" />
                    </div>
                  </motion.div>
                ))}
              </div>
           </div>
           
           <div className="p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
              <div className="flex items-center gap-5 relative z-10">
                 <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg">
                    <Sparkles className="w-6 h-6 fill-current" />
                 </div>
                 <p className="text-sm font-medium leading-relaxed text-white/70 italic">
                  “系统已自动加载 <span className="text-white font-bold">阿白专属 </span> 创作风格。接下来的所有生成结果都将延续您高互动、强共鸣的表达特色。”
                 </p>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand/10 blur-3xl rounded-full" />
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const WorkspaceLayout = ({ 
  appState, 
  onStart, 
  files, 
  setFiles,
  strategyWeights,
  setStrategyWeights,
  coreAnchors,
  setCoreAnchors,
  analysisResult,
  showToast
}: { 
  appState: AppState, 
  onStart: () => void,
  files: FileItem[],
  setFiles: React.Dispatch<React.SetStateAction<FileItem[]>>,
  strategyWeights: StrategyWeight[],
  setStrategyWeights: React.Dispatch<React.SetStateAction<StrategyWeight[]>>,
  coreAnchors: CoreAnchor[],
  setCoreAnchors: React.Dispatch<React.SetStateAction<CoreAnchor[]>>,
  analysisResult: AnalysisResult | null,
  showToast: (msg: string, type?: 'success'|'error'|'info') => void
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const maxSize = 200 * 1024 * 1024; // 200MB
    const validFiles: {file: File, id: string}[] = [];
    
    Array.from(newFiles).forEach(f => {
      if (f.size > maxSize) {
        showToast(`素材 [${f.name}] 超过 200MB 限制，请裁剪后投喂`, 'error');
      } else {
        validFiles.push({ file: f, id: Math.random().toString(36).substr(2, 9) });
      }
    });

    if (validFiles.length === 0) return;

    // Simulate upload progress
    const initItems: FileItem[] = validFiles.map(vf => ({
      id: vf.id,
      file: vf.file,
      status: 'uploading',
      progress: 0
    }));

    setFiles(prev => [...prev, ...initItems]);

    initItems.forEach(item => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'completed', progress: 100 } : f));
        } else {
          setFiles(prev => prev.map(f => f.id === item.id ? { ...f, progress } : f));
        }
      }, 300);
    });
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };
  
  const updateWeight = (id: string, newVal: number) => {
    setStrategyWeights(prev => prev.map(w => w.id === id ? { ...w, value: newVal } : w));
  };

  const toggleAnchor = (id: string) => {
    setCoreAnchors(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };


  return (
    <section id="workspace" className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
        
        {/* Left: Input Panel */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-100 rounded-[3.5rem] p-10 lg:p-14 shadow-sm h-full flex flex-col justify-between space-y-14 premium-shadow"
          >
            <div className="space-y-14">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-display font-bold text-slate-900">素材投喂</h3>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400">02</div>
                </div>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  multiple 
                  onChange={(e) => handleFiles(e.target.files)}
                  accept="video/*,text/plain,application/pdf"
                />
                
                <div 
                  className={`group relative h-80 border-2 border-dashed rounded-[3rem] flex flex-col items-center justify-center gap-8 transition-all cursor-pointer overflow-hidden inner-shadow ${isDragging ? 'border-brand bg-brand/[0.02]' : 'border-slate-100 hover:border-brand/40 hover:bg-slate-50/50'}`}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className={`w-24 h-24 rounded-[2.5rem] bg-white shadow-2xl border border-slate-50 flex items-center justify-center transition-all duration-700 ${isDragging ? 'scale-110 -rotate-3 translate-y-[-10px]' : 'group-hover:scale-105'}`}>
                    <Upload className="w-10 h-10 text-brand" />
                  </div>
                  <div className="text-center px-10">
                    <p className="font-bold text-slate-900 text-xl mb-3">点击或拖拽文件进入</p>
                    <p className="text-sm text-slate-400 leading-relaxed max-w-[280px] mx-auto">支持 MP4, MOV, PDF. 单个最高 200MB，支持多片段并行投喂</p>
                  </div>
                </div>

                {/* File List */}
                <AnimatePresence>
                  {files.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-8 space-y-3"
                    >
                      {files.map(file => (
                        <motion.div 
                          key={file.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="relative overflow-hidden flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
                        >
                          {file.status === 'uploading' && (
                            <div className="absolute top-0 left-0 bottom-0 bg-brand/10 w-full rounded-r-2xl pointer-events-none transition-all duration-300" style={{ transform: `translateX(${(file.progress - 100)}%)` }} />
                          )}
                          <div className="flex items-center gap-4 overflow-hidden relative z-10 w-full">
                            <Video className="w-5 h-5 text-brand shrink-0" />
                            <div className="flex-1 min-w-0 pr-4">
                               <span className="text-sm font-bold text-slate-900 truncate block">{file.file.name}</span>
                               {file.status === 'uploading' && <span className="text-[10px] text-brand/70 font-bold block">解构成像中 {file.progress}%</span>}
                            </div>
                          </div>
                          {file.status === 'uploading' ? (
                            <div className="w-4 h-4 rounded-full border-2 border-brand border-t-transparent animate-spin shrink-0 relative z-10" />
                          ) : (
                            <button onClick={(e) => { e.stopPropagation(); removeFile(file.id); }} className="p-2 text-slate-300 hover:text-red-500 transition-colors shrink-0 relative z-10">
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-10">
                <div className="space-y-6">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center justify-between">
                    <span>流量分发策略调节</span>
                  </h4>
                  <div className="space-y-8">
                    {strategyWeights.map((slider) => (
                      <div key={slider.id} className="space-y-4 group">
                         <div className="flex justify-between text-[11px] font-bold text-slate-900 uppercase tracking-tighter">
                            <span className={slider.value < 50 ? 'text-brand' : ''}>{slider.sideA}</span>
                            <span className="text-slate-300 px-2 flex-1 text-center border-b border-dashed border-slate-100 mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity">{slider.label}</span>
                            <span className={slider.value > 50 ? 'text-brand' : ''}>{slider.sideB}</span>
                         </div>
                         <div className="relative">
                            <input 
                              type="range" 
                              min="0" 
                              max="100" 
                              value={slider.value}
                              onChange={(e) => updateWeight(slider.id, parseInt(e.target.value))}
                              className="w-full absolute inset-0 z-10 opacity-0 cursor-pointer"
                            />
                            <div className="h-2 bg-slate-100 rounded-full relative overflow-hidden group/bar">
                               <motion.div 
                                 className="absolute h-full bg-slate-900 transition-colors pointer-events-none" 
                                 style={{ width: `${slider.value}%` }} 
                               />
                               {slider.value !== 50 && (
                                  <div 
                                    className="absolute top-1/2 -translate-y-1/2 w-1 h-3 bg-white" 
                                    style={{ left: `${slider.value}%`, transform: `translate(-50%, -50%)` }} 
                                  />
                               )}
                            </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                   <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">核心锚点定制</h4>
                   <div className="flex flex-wrap gap-3">
                      {coreAnchors.map(anchor => (
                        <button 
                          key={anchor.id} 
                          onClick={() => toggleAnchor(anchor.id)}
                          className={`px-6 py-3 border rounded-2xl text-xs font-bold transition-all ${anchor.active ? 'bg-brand/[0.05] border-brand text-brand shadow-md shadow-brand/10' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'}`}
                        >
                          {anchor.label}
                        </button>
                      ))}
                   </div>
                </div>
              </div>
            </div>

            <button 
              onClick={onStart}
              disabled={appState === 'processing'}
              className="w-full py-7 bg-brand text-white rounded-[2.5rem] font-bold text-xl shadow-2xl shadow-brand/20 flex items-center justify-center gap-4 active:scale-[0.98] transition-all disabled:grayscale disabled:opacity-50 group overflow-hidden relative"
            >
              <div className="relative z-10 flex items-center gap-3">
                {appState === 'processing' ? '正在重塑视觉 DNA...' : '开启 AI 深度解构'}
                <Zap className={`w-7 h-7 fill-current ${appState === 'processing' ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
              </div>
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </motion.div>
        </div>

        {/* Right: Neural Console */}
        <div className="lg:col-span-7 h-full flex flex-col order-1 lg:order-2">
           <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 bg-slate-900 rounded-[4rem] p-12 lg:p-16 text-white relative overflow-hidden flex flex-col min-h-[750px] shadow-2xl shadow-slate-900/40"
           >
              {/* Header */}
              <div className="flex items-center justify-between mb-24 relative z-10">
                 <div className="flex items-center gap-4 bg-white/[0.03] border border-white/10 pl-3 pr-5 py-2 rounded-full">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse" />
                    <span className="text-[10px] font-mono tracking-[0.4em] font-bold text-white/50 uppercase">Neural Analysis Log</span>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white/40 hover:text-brand hover:border-brand/40 transition-all cursor-pointer"><Settings className="w-5 h-5" /></div>
                 </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col justify-center relative z-10">
                {appState === 'idle' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center max-w-sm mx-auto"
                  >
                     <div className="w-32 h-32 bg-white/[0.02] border border-white/10 rounded-[3.5rem] flex items-center justify-center mx-auto mb-12 shadow-inner">
                        <Video className="w-14 h-14 text-white/10" />
                     </div>
                     <h3 className="text-3xl font-display font-medium text-white/90 mb-6 tracking-tight">等待投喂素材</h3>
                     <p className="text-white/30 text-lg leading-relaxed font-light">
                        请在左侧上传或拖入视频片段。<br/>AI 会为您锁定每一帧的潜在流量锚点。
                     </p>
                  </motion.div>
                )}

                {appState === 'processing' && (
                  <div className="space-y-20">
                     <div className="space-y-8 text-center sm:text-left">
                        <motion.p 
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-5xl lg:text-6xl font-display font-medium tracking-tight text-white"
                        >
                          深度视觉解构中...
                        </motion.p>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                           <motion.div 
                             className="h-full bg-brand shadow-[0_0_30px_rgba(252,53,76,0.8)]"
                             initial={{ width: 0 }}
                             animate={{ width: '100%' }}
                             transition={{ duration: 4, ease: "easeInOut" }}
                           />
                        </div>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {[
                          { l: '视觉语义切片', s: 'Processing...', v: 45 },
                          { l: '全域爆款索引', s: 'Syncing DB...', v: 12 },
                          { l: '账号 DNA 对齐', s: 'Applying Style...', v: 88 },
                          { l: '流量峰值锚定', s: 'Pending...', v: 0 }
                        ].map((item, i) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 + 0.5 }}
                            className="p-10 bg-white/[0.03] border border-white/5 rounded-[3rem] space-y-5 hover:bg-white/[0.06] transition-all hover:border-brand/20 group"
                          >
                             <div className="flex justify-between items-center">
                               <span className="text-[11px] font-bold text-white/30 uppercase tracking-[0.3em]">{item.l}</span>
                               <span className="text-[11px] font-mono text-brand font-bold">{item.v}%</span>
                             </div>
                             <div className="text-xl font-medium text-white/80 group-hover:text-white transition-colors">{item.s}</div>
                          </motion.div>
                        ))}
                     </div>
                  </div>
                )}

                {appState === 'result' && analysisResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-10"
                  >
                     <div className="flex items-center justify-between mb-6">
                        <div className="space-y-2 text-left">
                          <h3 className="text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight">分析报告已就绪</h3>
                          <p className="text-white/40 text-lg">基于您选择的 {analysisResult.tags.length} 个锚点，生成了 <span className="text-brand font-bold">{analysisResult.hooks.length}</span> 个关键决策维度</p>
                        </div>
                        <div className="w-20 h-20 bg-brand/10 border border-brand/20 rounded-[2.5rem] p-4 pulse-glow hidden sm:flex items-center justify-center">
                           <Sparkles className="w-10 h-10 text-brand" />
                        </div>
                     </div>
                     
                     <div className="space-y-5">
                        {analysisResult.hooks.map((p, i) => (
                          <motion.div 
                            key={p.id}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group p-10 bg-white/[0.03] border border-white/10 rounded-[3.5rem] hover:bg-white/[0.08] hover:border-brand/50 transition-all flex items-center justify-between cursor-pointer shadow-inner"
                          >
                             <div className="flex items-center gap-10">
                                <span className={`w-14 h-14 rounded-[1.5rem] flex items-center justify-center font-display font-bold text-xl ${p.id === '01' ? 'bg-brand text-white shadow-[0_0_20px_rgba(252,53,76,0.4)]' : 'bg-white/10 text-white/30'}`}>
                                   {p.id}
                                </span>
                                <div className="text-left">
                                   <p className="text-[11px] font-bold text-brand uppercase tracking-[0.3em] mb-2">{p.title}</p>
                                   <p className="text-2xl font-bold group-hover:text-white transition-colors">{p.content}</p>
                                </div>
                             </div>
                             <div className="flex items-center gap-12 text-right">
                                <div>
                                   <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Impact</p>
                                   <p className="text-2xl font-mono font-bold text-brand">{p.impact}</p>
                                </div>
                             </div>
                          </motion.div>
                        ))}
                     </div>
                  </motion.div>
                )}
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

const VideoPreviewArea = ({ analysisResult, setAnalysisResult, files, showToast, strategyWeights }: { analysisResult: AnalysisResult, setAnalysisResult: (a: AnalysisResult) => void, files: FileItem[], showToast: (msg: string, type?: 'success'|'error'|'info') => void, strategyWeights: StrategyWeight[] }) => {
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [mediaUrl, setMediaUrl] = useState<string>('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&auto=format&fit=crop&q=60');
  const [isVideo, setIsVideo] = useState(false);

  useEffect(() => {
    if (files.length > 0 && files[0].file) {
      const url = URL.createObjectURL(files[0].file);
      setMediaUrl(url);
      setIsVideo(files[0].file.type.startsWith('video/'));
      return () => URL.revokeObjectURL(url);
    }
  }, [files]);

  const handleCopy = () => {
    // extract text from HTML in caption
    const textContent = new DOMParser().parseFromString(analysisResult.caption, 'text/html').body.textContent || '';
    const fullText = `${analysisResult.hooks[0]?.content || ''}\n\n${textContent}\n\n${analysisResult.tags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    showToast('文案已复制到剪贴板！', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    if (exporting) return;
    setExporting(true);
    
    // Generate a simple HTML document containing the mixed media content
    const exportContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>导出文档: ${analysisResult.hooks[0]?.content || '无标题'}</title>
        <style>
          body { font-family: sans-serif; max-width: 600px; margin: 40px auto; line-height: 1.6; color: #333; }
          img { max-width: 100%; border-radius: 8px; margin: 16px 0; }
          .tags { display: flex; gap: 8px; margin-top: 24px; }
          .tag { background: #f1f5f9; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
        </style>
      </head>
      <body>
        <h2>${analysisResult.hooks[0]?.content || '文档'}</h2>
        <div>${analysisResult.caption}</div>
        <div class="tags">
          ${analysisResult.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([exportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Copy_Export_${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setExporting(false);
      showToast('所有项目均已成功导出并保存至本地文件。', 'success');
    }, 1000);
  };

  return (
  <section className="py-32 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
            <Layout className="w-4 h-4 text-slate-400" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Virtual Simulator</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-8 tracking-tight leading-tight">发布前最后一公里：实机预览</h2>
          <p className="text-xl text-slate-500 leading-relaxed font-light">
            基于投喂的真实素材片段，我们为您预演在小红书环境下的呈现形态。图文混排编辑让您可以直接插入图片辅助说明。
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex gap-4"
        >
           <button onClick={handleCopy} className={`px-10 py-6 text-white rounded-[2rem] font-bold flex items-center gap-4 transition-all hover:bg-black active:scale-[0.98] shadow-2xl relative overflow-hidden group ${copied ? 'bg-brand' : 'bg-slate-900'}`}>
             <span className="relative z-10">{copied ? '已复制全部文案！' : '一键提取全量文案'}</span>
             {copied ? <CheckCircle className="w-5 h-5 relative z-10" /> : <Package className="w-5 h-5 group-hover:translate-y-1 transition-transform relative z-10" />}
           </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
        {/* Deep Device Mockup */}
        <div className="lg:col-span-5 flex justify-center sticky top-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[400px] aspect-[9/18.5] perspective-1000 group/device"
          >
             <div className="absolute inset-0 bg-slate-900 rounded-[5rem] shadow-[0_100px_100px_-50px_rgba(0,0,0,0.4)] border-[14px] border-slate-900 ring-4 ring-slate-100 ring-offset-[14px] overflow-hidden group-hover/device:shadow-[0_120px_120px_-40px_rgba(252,53,76,0.15)] transition-all duration-700">
                {/* Dynamic Content */}
                <div className="absolute inset-0 bg-black transition-transform duration-1000 group-hover/device:scale-105 flex items-center justify-center">
                   {isVideo ? (
                     <video src={mediaUrl} className="w-full h-full object-cover opacity-90" autoPlay muted loop playsInline />
                   ) : (
                     <img src={mediaUrl} className="w-full h-full object-cover opacity-90" />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                   
                   {/* Play Button with Glassmorphism */}
                   {isVideo && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform cursor-pointer group-hover/btn:bg-white/20 pointer-events-auto">
                           <Play className="w-10 h-10 text-white fill-current translate-x-1" />
                        </div>
                     </div>
                   )}
                   
                   {/* Bottom info */}
                   <div className="absolute bottom-[100px] left-5 right-16 text-white space-y-3 z-10">
                     <p className="font-bold text-[17px] leading-snug drop-shadow-md">{analysisResult.hooks[0]?.content}</p>
                     <p 
                       className="text-[13px] opacity-90 leading-relaxed font-light line-clamp-3 drop-shadow" 
                       dangerouslySetInnerHTML={{ __html: analysisResult.caption.replace(/<img[^>]*>/g, '[图片]') }}
                     />
                     <div className="flex gap-2 flex-wrap mt-2">
                       {analysisResult.tags.map(t => <span key={t} className="px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-bold shadow-sm">{t}</span>)}
                     </div>
                   </div>

                   {/* Vertical Interaction Bar */}
                   <div className="absolute right-3 bottom-[110px] flex flex-col items-center gap-7 z-10">
                      <div className="w-12 h-12 rounded-full border-[1.5px] border-white shadow-lg overflow-hidden hover:scale-105 transition-transform mb-2">
                         <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                      {[{i: Heart, v: '2.4w'}, {i: MessageSquare, v: '1.2k'}, {i: Bookmark, v: '5.8k'}, {i: Share2, v: '分享'}].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1 text-white/90 cursor-pointer hover:text-brand transition-colors">
                           <item.i className="w-7 h-7 drop-shadow-lg" />
                           <span className="text-[10px] font-bold tracking-tight drop-shadow">{item.v}</span>
                        </div>
                      ))}
                   </div>
                </div>
                
                {/* iPhone Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-b-3xl z-40" />
                
                {/* Bottom Navigation */}
                <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-black/80 backdrop-blur-3xl border-t border-white/10 flex items-start pt-4 justify-around px-6 z-50">
                   {[Layout, Search, PlusSquare, MessageSquare, User].map((Ic, i) => (
                     <div key={i} className={`flex flex-col items-center justify-center gap-1 ${i===2 ? '-mt-2' : ''}`}>
                       <Ic className={`w-6 h-6 transition-colors ${i === 2 ? 'text-brand scale-125' : 'text-white/40'}`} />
                       {i === 2 ? null : <div className="w-1 h-1 rounded-full bg-transparent" />}
                     </div>
                   ))}
                </div>
             </div>
          </motion.div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-7 space-y-12">
           
           {/* Editor & Chart Section */}
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
             {/* Inline Editor */}
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="p-10 bg-white border border-slate-100 rounded-[3.5rem] space-y-8 shadow-2xl premium-shadow flex flex-col min-h-[500px]"
             >
               <div className="flex items-center justify-between">
                 <h4 className="text-[11px] font-bold text-brand uppercase tracking-[0.3em] flex items-center gap-2">
                   <Edit3 className="w-4 h-4" /> 智能图文草稿箱
                 </h4>
               </div>
               
               <div className="space-y-6 flex-1 flex flex-col">
                 <div className="space-y-3 flex-1 flex flex-col">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">首帧爆点 (Hook)</label>
                   <textarea 
                     value={analysisResult.hooks[0]?.content || ''}
                     onChange={(e) => {
                       const newHooks = [...analysisResult.hooks];
                       if(newHooks[0]) newHooks[0].content = e.target.value;
                       setAnalysisResult({...analysisResult, hooks: newHooks});
                     }}
                     className="w-full bg-slate-50 border border-slate-100 p-5 rounded-[2rem] font-bold text-slate-900 resize-none focus:outline-none focus:border-brand/40 focus:ring-4 focus:ring-brand/10 transition-all flex-[0.3] min-h-[100px]"
                   />
                 </div>
                 <div className="space-y-3 flex-1 flex flex-col">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">正文配文与标签 (支持插入图片)</label>
                   <RichEditor 
                     html={analysisResult.caption}
                     onChange={(c) => setAnalysisResult({...analysisResult, caption: c})}
                   />
                 </div>
               </div>
             </motion.div>

             {/* Radar / Bar Chart */}
             <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-10 bg-[#FAF9F6] border border-slate-100 rounded-[3.5rem] space-y-8 shadow-sm flex flex-col"
              >
                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                   <PieChart className="w-4 h-4" /> 预估数据雷达
                 </h4>
                 
                 <div className="space-y-6 flex-1 justify-center flex flex-col">
                    {[
                      { l: '综合商业指数', val: strategyWeights[0]?.value || 75 },
                      { l: '搜索占坑预估', val: strategyWeights[1]?.value || 60 },
                      { l: '留存与完播率', val: strategyWeights[2]?.value || 40 },
                      { l: '自然原生感', val: strategyWeights[3]?.value || 85 },
                      { l: '互动转化率', val: Math.round(((strategyWeights[0]?.value || 75) + (strategyWeights[3]?.value || 85)) / 2) }
                    ].map((score, i) => (
                      <div key={i} className="space-y-2 group/bar">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-slate-600 group-hover/bar:text-brand transition-colors">{score.l}</span>
                          <span className="text-brand font-mono">{score.val}</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${score.val}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full bg-brand rounded-full relative"
                          >
                             <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ maskImage: 'linear-gradient(45deg, transparent 25%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 50%, transparent 50%, transparent 75%, rgba(0,0,0,1) 75%, rgba(0,0,0,1))', maskSize: '1rem 1rem' }} />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                 </div>
                 
                 <div className="p-5 bg-slate-900 rounded-[2rem] border border-slate-800 text-center">
                    <p className="text-xs text-white/70 leading-relaxed font-light">
                       当前方案在 <span className="text-brand font-bold">{analysisResult.tags[0] || '#热门'}</span> 赛道的点击潜力已超过 94% 存量内容。
                    </p>
                 </div>
              </motion.div>
           </div>

           {/* Export Pack */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="p-12 bg-white rounded-[4rem] border border-slate-100 space-y-10 shadow-sm"
           >
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] flex justify-between items-center">
                <span>导出清单 / DNA PACK</span>
                <button onClick={handleExport} className="text-brand hover:underline">{exporting ? '导出中...' : '一键打包导出'}</button>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {[
                   { name: '爆款封面 A (高点击率定制)', ext: 'PNG', size: '2.4MB' },
                   { name: 'AI 字幕流 (适配语言节奏)', ext: 'SRT', size: '12KB' },
                   { name: '4K 已切片素材 (HOOK核心)', ext: 'MOV', size: '38.5MB' },
                   { name: '决策文案与标签组', ext: 'TXT', size: '1KB' }
                 ].map((file, i) => (
                   <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl border border-slate-100 hover:border-brand/40 transition-all hover:-translate-y-1 group">
                     <div className="flex items-center gap-5">
                       <button onClick={handleExport} className="w-12 h-12 bg-white shadow-sm rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-brand group-hover:text-white transition-all">
                         <Download className="w-5 h-5" />
                       </button>
                       <div>
                         <p className="text-sm font-bold text-slate-900 group-hover:text-brand transition-colors">{file.name}</p>
                         <p className="text-[10px] text-slate-400 font-mono tracking-widest">{file.ext} • {file.size}</p>
                       </div>
                     </div>
                   </div>
                 ))}
              </div>
           </motion.div>

           <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 p-16 rounded-[5rem] text-white relative overflow-hidden shadow-2xl group"
           >
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                 <div className="space-y-10">
                    <h4 className="text-3xl md:text-4xl font-display font-medium leading-tight">投产比最大化，<br/>由此开始。</h4>
                    <p className="text-white/40 text-lg font-light leading-relaxed">导出所有经过视觉 DNA 重塑与 AI 决策优化的素材，一键同步您的内容工作流。</p>
                    <button onClick={handleExport} className="w-full sm:w-auto px-12 py-6 bg-brand text-white rounded-[2.5rem] font-bold text-xl hover:shadow-[0_0_30px_rgba(252,53,76,0.4)] transition-all flex items-center justify-center gap-4 active:scale-[0.98]">
                       {exporting ? '正在生成包裹...' : '打包导出全套方案'}
                       {exporting ? <Zap className="w-7 h-7 animate-pulse" /> : <Download className="w-7 h-7" />}
                    </button>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { icon: FileText, t: '多格式导出', desc: 'PDF/JSON/PPT' },
                      { icon: Settings, t: '自定义质量', desc: '4K/ProRes/HEVC' },
                      { icon: Zap, t: '一键发布对齐', desc: 'Meta-Optimization' },
                      { icon: ExternalLink, t: '团队协同共享', desc: 'Cloud Workspace' }
                    ].map((feat, i) => (
                      <div key={i} className="p-6 bg-white/[0.04] border border-white/5 rounded-[2.5rem] space-y-4 hover:bg-white/[0.08] transition-all group/feat">
                        <feat.icon className="w-8 h-8 text-brand group-hover/feat:scale-110 transition-transform" />
                        <div>
                          <p className="text-[11px] font-bold text-white/80 uppercase mb-1">{feat.t}</p>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest">{feat.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
              
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 blur-[140px] rounded-full -mr-40 -mt-40 opacity-30 pointer-events-none" />
           </motion.div>
        </div>
      </div>
    </div>
  </section>
  );
};

const TrendSection = () => (
  <section className="py-32 bg-[#FCFAF8] relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-100/50 border border-slate-200 rounded-full mb-8 shadow-sm">
            <LineChart className="w-4 h-4 text-slate-400" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Market Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">爆款前哨站</h2>
          <p className="text-xl text-slate-500 max-w-2xl font-light leading-relaxed">实时追踪小红书全域热点趋势。每一秒的增长数据，都在为您沉淀更精准的内容决策依据。</p>
        </motion.div>
        <button className="text-brand font-bold text-lg flex items-center gap-3 group transition-transform hover:translate-x-2">
          进入完整趋势库
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
        {[
          { icon: Sparkles, title: '视觉情绪：暖调胶片感', tag: '近期暴涨 120%', color: 'text-brand bg-brand/[0.04]' },
          { icon: History, title: '叙事结构：红黑榜对比', tag: '高点击率保证', color: 'text-orange-500 bg-orange-500/[0.04]' },
          { icon: Search, title: 'SEO 黑马：反向旅游', tag: '搜索潜力巨大', color: 'text-blue-500 bg-blue-500/[0.04]' },
          { icon: MessageSquare, title: '标题：被骗了系列', tag: '经典情绪钩子', color: 'text-purple-500 bg-purple-500/[0.04]' }
        ].map((trend, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -12, rotateX: 2, rotateY: -2 }}
            className="group p-12 bg-white border border-slate-100 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
          >
            <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-10 transition-transform group-hover:scale-110 duration-500 ${trend.color}`}>
              <trend.icon className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-2xl text-slate-900 mb-4 leading-tight tracking-tight group-hover:text-brand transition-colors">{trend.title}</h3>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
               <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{trend.tag}</span>
            </div>
            
            {/* Subtle Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
    
    <div className="absolute bottom-0 right-0 -mr-64 -mb-64 w-[600px] h-[600px] bg-brand/[0.02] blur-[140px] rounded-full pointer-events-none" />
  </section>
);

const FAQSection = () => (
  <section className="py-32 max-w-5xl mx-auto px-6 relative overflow-hidden">
    <div className="text-center mb-24 relative z-10">
      <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
        <MessageSquare className="w-4 h-4 text-slate-400" />
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Knowledge Base</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">智库常驻问题</h2>
      <p className="text-xl text-slate-500 font-light">如果您还有其他疑问，欢迎随时查看我们的深度指南。</p>
    </div>
    
    <div className="space-y-6 relative z-10">
      {[
        { q: '同步账号会泄露我的私人信息吗？', a: '绝对不会。我们仅通过小红书公开 API 获取您的公开作品集数据（包括标题、正文、标签、点赞数等），用于风格学习训练，不会涉及您的非公开资料或登录凭证。' },
        { q: '为什么我上传视频后分析失败了？', a: '请检查您的视频格式是否为 MP4 或 MOV，且单个文件不要超过 500MB。如视频色彩描述档过于复杂（如某些 10bit HDR 视频），建议先在手机端简单导出后再上传。' },
        { q: 'AI 生成的内容会被平台识别为非原创吗？', a: 'RedHook 的逻辑是“增强”而非“代替”。我们是在您的原始素材基础上提供决策建议，且配文通过您的账号 DNA 进行定制化生成，具有极高的原生原创度，完全符合平台收录标准。' }
      ].map((faq, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="group bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden hover:border-brand/40 hover:shadow-2xl transition-all duration-500 premium-shadow"
        >
          <details className="w-full">
            <summary className="list-none w-full text-left p-10 flex items-center justify-between cursor-pointer focus:outline-none">
              <span className="text-lg md:text-xl font-bold text-slate-900 pr-10">{faq.q}</span>
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                 <ChevronDown className="w-6 h-6 transition-transform group-open:rotate-180" />
              </div>
            </summary>
            <div className="px-10 pb-10 pt-0">
              <p className="text-lg text-slate-500 leading-relaxed max-w-3xl font-light">{faq.a}</p>
            </div>
          </details>
        </motion.div>
      ))}
    </div>
    
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/[0.01] blur-[140px] rounded-full pointer-events-none" />
  </section>
);

const Footer = () => (
  <footer className="bg-slate-900 pt-32 pb-16 px-6 relative overflow-hidden">
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-20 mb-24">
        <div className="md:col-span-5 space-y-12">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <span className="text-2xl font-display font-bold tracking-tighter text-white">RedHook<span className="text-brand">AI</span></span>
          </div>
          <p className="text-white/40 text-lg leading-relaxed max-w-sm">
            专为小红书创作者打造的 AI 深度决策引擎。锚定爆款基因，让每一次发布都更有底气。
          </p>
          <div className="flex gap-6">
            {['WeChat', 'Xiaohongshu', 'Email'].map(social => (
              <a key={social} href="#" className="text-white/20 hover:text-brand transition-colors font-bold text-xs uppercase tracking-widest">{social}</a>
            ))}
          </div>
        </div>
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div className="space-y-8">
            <h5 className="text-white font-bold text-xs uppercase tracking-[0.3em]">产品</h5>
            <div className="flex flex-col gap-4">
              {['工作台', '功能介绍', '更新日志', '价格方案'].map(link => (
                <a key={link} href="#" className="text-white/40 hover:text-white transition-colors text-sm">{link}</a>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h5 className="text-white font-bold text-xs uppercase tracking-[0.3em]">资源</h5>
            <div className="flex flex-col gap-4">
              {['创作者智库', '帮助中心', 'API 文档', '社区论坛'].map(link => (
                <a key={link} href="#" className="text-white/40 hover:text-white transition-colors text-sm">{link}</a>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h5 className="text-white font-bold text-xs uppercase tracking-[0.3em]">法律</h5>
            <div className="flex flex-col gap-4">
              {['隐私政策', '服务条款', 'Cookie 政策'].map(link => (
                <a key={link} href="#" className="text-white/40 hover:text-white transition-colors text-sm">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-8">
        <p className="text-[10px] font-mono text-white/20 tracking-widest uppercase">© 2026 REDHOOK AI NEURAL ENGINE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <span className="text-[10px] font-mono text-white/10 tracking-widest uppercase">STABILITY: EXTREME</span>
          <span className="text-[10px] font-mono text-white/10 tracking-widest uppercase">REGION: CN-EAST</span>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand/20 to-transparent" />
  </footer>
);

const HistoryPage = ({ setView }: { setView: (v: View) => void }) => (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <History className="w-5 h-5 text-brand" />
          <span className="text-[11px] font-bold text-brand uppercase tracking-[0.3em]">Project Archives</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">创作轨迹</h2>
        <p className="text-xl text-slate-500 max-w-2xl font-light">回溯每一份灵感的诞生，复用经过验证的成功逻辑。</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="搜索项目、赛道..." className="pl-12 pr-6 py-3 bg-white border border-slate-100 rounded-2xl w-64 focus:outline-none focus:border-brand/40 transition-all shadow-sm" />
        </div>
      </div>
    </div>

    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="relative mb-10">
        <History className="w-32 h-32 text-slate-100 drop-shadow-sm" />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 bg-brand/5 blur-2xl rounded-full"
        />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">您的创作之旅刚刚开始</h3>
      <p className="text-slate-400 text-base mb-10 max-w-sm leading-relaxed">第一篇爆款笔记会在 5 分钟后从这里诞生。<br/>所有的分析记录与资产都将安全存档于此。</p>
      <button onClick={() => setView('home')} className="px-10 py-5 bg-brand text-white rounded-[2rem] font-bold text-lg hover:shadow-[0_0_30px_rgba(252,53,76,0.3)] transition-all flex items-center gap-3 active:scale-95">
        <Sparkles className="w-5 h-5 fill-current" />
        立即开始创作
      </button>
    </div>
  </div>
);

const ExportCenterPage = ({ setView, showToast }: { setView: (v: View) => void, showToast: (msg: string, type?: 'success'|'error'|'info') => void }) => {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const handleDownload = (i: number) => {
    setDownloadingId(i);
    setTimeout(() => {
      setDownloadingId(null);
      showToast('下载已完成，保存在 Downloads 文件夹中。', 'success');
    }, 1500);
  };

  return (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="mb-20">
      <div className="flex items-center gap-3 mb-6">
        <Download className="w-5 h-5 text-brand" />
        <span className="text-[11px] font-bold text-brand uppercase tracking-[0.3em]">Download Hub</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">导出中心</h2>
      <p className="text-xl text-slate-500 max-w-2xl font-light leading-relaxed">获取您的全套分发资产。所有内容经过 AI 优化，确保在发布的瞬间即具备爆发潜力。</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
      <div className="lg:col-span-8 space-y-8">
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center border border-slate-100 rounded-[3rem] bg-white premium-shadow">
          <div className="relative mb-10">
            <Package className="w-32 h-32 text-slate-100 drop-shadow-sm" />
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-brand/5 blur-2xl rounded-full"
            />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">暂无任何导出资源</h3>
          <p className="text-slate-400 text-base mb-10 max-w-sm leading-relaxed">您的首个灵感包裹正等待被创造。<br/>在工作台完成生成后，即可将其一键打包至此。</p>
          <button onClick={() => setView('home')} className="px-10 py-5 bg-brand text-white rounded-[2rem] font-bold text-lg hover:shadow-[0_0_30px_rgba(252,53,76,0.3)] transition-all flex items-center gap-3 active:scale-95">
            <Sparkles className="w-5 h-5 fill-current" />
            前往工作台探索
          </button>
        </div>
      </div>
      
      <div className="lg:col-span-4 space-y-8">
        <div className="p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-2xl font-display font-bold mb-4">导出说明</h4>
            <p className="text-white/40 mb-8 leading-relaxed font-light">全份导出包内含：高清视频文件、优化后的文案、关键词分析表、以及平台发布参数建议。</p>
            <div className="space-y-4">
              {['文案 TXT', '数据清单 JSON', 'SRT 字幕', '优化建议 PDF'].map(t => (
                <div key={t} className="flex items-center gap-3 text-sm font-bold text-white/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand/20 blur-[80px] -mr-16 -mt-16" />
        </div>
      </div>
    </div>
  </div>
  );
};

const DemoCenterPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDemo, setActiveDemo] = useState("主线全流程演示");

  return (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-20">
      <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
        <Sparkles className="w-4 h-4 text-slate-400" />
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Quick Mastery</span>
      </div>
      <h2 className="text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight">产品演示中心</h2>
      <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">只需 5 分钟，解锁 AI 驱动的小红书创作全流程。</p>
    </div>

    <div 
      className="mb-24 rounded-[4rem] overflow-hidden border border-slate-100 shadow-2xl relative group cursor-pointer bg-slate-900"
      onClick={() => setIsPlaying(true)}
    >
      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&auto=format&fit=crop&q=80" alt="demo" className={`w-full h-[600px] object-cover transition-all duration-1000 ${isPlaying ? 'scale-110 opacity-30 blur-sm' : 'opacity-100 group-hover:scale-105'}`} />
      
      {!isPlaying ? (
        <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-3xl flex items-center justify-center text-white border border-white/30 animate-pulse">
            <Play className="w-12 h-12 fill-white ml-2" />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white space-y-6">
          <div className="w-20 h-20 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
          <p className="font-bold tracking-widest uppercase text-brand">缓冲演示视频中...</p>
        </div>
      )}

      <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between text-white z-10">
        <div>
          <h3 className="text-3xl font-display font-bold mb-2">{activeDemo}</h3>
          <p className="text-white/60 font-light">正在播放精彩片段 / 点击画面播放</p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { title: '素材上传', desc: '如何并行投喂多个素材片段', time: '1:10' },
        { title: '连接账号', desc: '风格同步与 DNA 提取', time: '0:45' },
        { title: '决策工作台', desc: '如何解读 AI 爆款建议', time: '2:20' },
        { title: '预览与导出', desc: '发布前的最后一次预览', time: '1:30' },
      ].map((demo, i) => (
        <div 
          key={i} 
          onClick={() => {
            setActiveDemo(demo.title);
            setIsPlaying(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`bg-white border rounded-[2.5rem] overflow-hidden transition-all premium-shadow group cursor-pointer ${activeDemo === demo.title ? 'border-brand shadow-brand/10 shadow-lg' : 'border-slate-100 hover:border-brand/40'}`}
        >
          <div className="h-48 bg-slate-100 relative overflow-hidden">
             <div className={`absolute inset-0 transition-all ${activeDemo === demo.title ? 'bg-brand/10' : 'bg-slate-900/10 group-hover:bg-slate-900/0'}`} />
             <div className="absolute top-4 right-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-full">{demo.time}</div>
             <Play className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all" />
          </div>
          <div className="p-8">
            <h4 className={`font-bold mb-2 ${activeDemo === demo.title ? 'text-brand' : 'text-slate-900'}`}>{demo.title}</h4>
            <p className="text-sm text-slate-400 font-light leading-relaxed">{demo.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

const HelpCenterPage = () => {
  const [activeTab, setActiveTab] = useState('getting-started');
  
  const categories = [
    { id: 'getting-started', name: '快速上手', icon: Zap },
    { id: 'upload', name: '素材上传', icon: Upload },
    { id: 'account', name: '账号连接', icon: Link2 },
    { id: 'strategy', name: '内容策略', icon: LineChart },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight">您好，需要什么帮助？</h2>
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input type="text" placeholder="搜索问题或知识点..." className="w-full pl-16 pr-8 py-6 bg-white border border-slate-100 rounded-[2.5rem] text-lg focus:outline-none focus:border-brand/40 shadow-sm premium-shadow" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-3 space-y-4">
          {categories.map(cat => (
            <button 
              key={cat.id} 
              onClick={() => setActiveTab(cat.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === cat.id ? 'bg-brand text-white shadow-xl shadow-brand/20' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <cat.icon className="w-5 h-5" />
              {cat.name}
            </button>
          ))}
        </div>
        
        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { q: '如何提高生成内容的转化率？', a: '我们建议您在投喂素材时，尽量包含 3-5 秒的关键冲突点或视觉钩子...' },
              { q: '视频文件过大上传失败怎么办？', a: '建议使用我们的桌面压缩工具，或在手机端将 4K 降频为 1080P 后再尝试导出...' },
              { q: '小红书账号同步为什么会失效？', a: '账号授权有效期通常为 30 天，如果失效请在“连接账号”页面点击重新授权即可...' },
              { q: '导出包里的 JSON 文件有什么用？', a: '该文件包含了所有的视频 Meta-data 元数据，可用于高级编辑器的参数一键导入...' }
            ].map((faq, i) => (
              <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:border-brand/20 transition-all premium-shadow">
                <h4 className="font-bold text-slate-900 mb-4">{faq.q}</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">{faq.a}</p>
                <button className="mt-6 text-brand text-[11px] font-bold uppercase tracking-widest hover:underline">阅读全文</button>
              </div>
            ))}
          </div>
          
          <div className="mt-16 p-10 bg-slate-50 rounded-[3rem] text-center">
            <h4 className="text-xl font-bold text-slate-900 mb-4">没找到您要的答案？</h4>
            <p className="text-slate-500 mb-8 font-light">我们的支持团队 24/7 为您守候。无论是在技术上还是创作策略上。</p>
            <button className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-brand transition-all">
              联系人工支持
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const KnowledgeHub = () => {
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  const articles = [
    { title: '垂直赛道定位指南', desc: '如何确定自己的内容边界，避免风格太散导致的粉丝流失。', icon: Filter, content: '选择赛道并非越小众越好，而是要找到“你的优势”与“市场需求”的交集。比如你可以将“美妆”加上“敏干皮”的标签。' },
    { title: '小红书标题黑马公式', desc: '拆解高点击标题的 3 个核心要素：好奇、焦虑与极致利他。', icon: MessageSquare, content: '标题 = 情绪触发 (竟然) + 核心方案 (这样吃) + 预期结果 (瘦了10斤)。不要直接写结论，要留下信息缺口。' },
    { title: '爆款开头的黄金3秒', desc: '为什么前3秒决定了80%的生命周期？如何建立视觉冲突。', icon: Zap, content: '前三秒如果不扔出诱饵，用户一定会划走。尝试使用：强烈的局部特写、出乎意料的动作、或者直接抛出用户的最大痛点。' },
    { title: '关键词 SEO 埋点技巧', desc: '如何让你的内容在搜索结果中稳居前排，获取长尾垂直流量。', icon: Search, content: '不要在标题里堆砌词汇。把核心关键词自然地融入标题前10个字，其次在首段和结尾自然重复，最后打好标签体系。' },
    { title: '账号权重与分发逻辑', desc: '深度解读小红书算法：从初始流量池到全域推荐的跃迁。', icon: BarChart3, content: '算法通过 CES (点赞、收藏、评论、转发) 来打分。初级池约500曝光，如果点击率>10%，不仅会扩量，还会触及非粉丝。' },
    { title: '内容收藏价值提升', desc: '什么样的内容会让用户“舍不得划走”并点击收藏文件夹？', icon: Bookmark, content: '相比于点赞因为“好看”，收藏通常因为“有用”。提供干货清单、明确的步骤流程、或是整理好的资源包。' },
  ];

  return (
  <section className="py-32 bg-white flex flex-col items-center">
    <div className="max-w-7xl mx-auto px-6 w-full">
      <div className="text-center mb-24">
        <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
          <BookCard className="w-4 h-4 text-slate-400" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Creator Academy</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8">创作者实验室</h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">让爆款不仅仅是运气。通过数据与 AI，建立可复制的个人内容生产方法论。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {articles.map((item, i) => (
          <motion.div 
            key={i}
            onClick={() => setActiveArticle(i)}
            whileHover={{ y: -10 }}
            className={`cursor-pointer p-10 border rounded-[3rem] group transition-all duration-500 shadow-sm ${activeArticle === i ? 'bg-white border-brand shadow-xl' : 'bg-[#FAF9F6] border-slate-100 hover:bg-white hover:border-brand/30 hover:shadow-2xl'}`}
          >
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-8 transition-all shadow-sm ${activeArticle === i ? 'bg-brand text-white border-brand' : 'bg-white border-slate-50 text-brand group-hover:bg-brand group-hover:text-white'}`}>
              <item.icon className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-display font-bold text-slate-900 mb-4 tracking-tight">{item.title}</h4>
            <p className="text-slate-500 leading-relaxed font-light mb-6">{item.desc}</p>
            
            <AnimatePresence>
              {activeArticle === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pt-6 border-t border-slate-100 overflow-hidden"
                >
                  <p className="font-bold text-slate-800 leading-relaxed"><span className="text-brand">AI 拆解：</span>{item.content}</p>
                  <button onClick={(e) => { e.stopPropagation(); setActiveArticle(null); }} className="mt-4 text-sm font-bold text-slate-400 hover:text-brand transition-colors">收起内容</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

const BookCard = ({ className }: { className?: string }) => (
  <div className={className}>
    <BookOpen className="w-full h-full" />
  </div>
);

// --- Main App ---

export default function App() {
  const [accountStatus, setAccountStatus] = useState<AccountStatus>('disconnected');
  const [appState, setAppState] = useState<AppState>('idle');
  const [syncData, setSyncData] = useState<SyncData | null>(null);
  const [currentView, setCurrentView] = useState<View>('home');
  const [files, setFiles] = useState<FileItem[]>([]);
  
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Math.random().toString(36).substring(7);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };
  
  const [strategyWeights, setStrategyWeights] = useState<StrategyWeight[]>([
    { id: 'conversion', label: '商业转化', sideA: '硬广直给', sideB: '自然流露', value: 75 },
    { id: 'seo', label: '搜索占坑', sideA: '泛流量', sideB: '精准词', value: 60 },
    { id: 'retention', label: '完播率', sideA: '前置结果', sideB: '悬念反转', value: 40 },
    { id: 'native', label: '平台原生感', sideA: '精美包装', sideB: '真实生活', value: 85 }
  ]);
  
  const [coreAnchors, setCoreAnchors] = useState<CoreAnchor[]>([
    { id: 'emotion', label: '#人物情绪', active: false },
    { id: 'conflict', label: '#冲突点', active: true },
    { id: 'dry', label: '#干货信息', active: true },
    { id: 'comment', label: '#评论引导', active: false },
    { id: 'save', label: '#收藏点', active: true },
    { id: 'persona', label: '#人设标签', active: false },
  ]);

  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleConnect = () => {
    setAccountStatus('connecting');
    setTimeout(() => {
      setSyncData({
        posts: 124,
        avgLikes: '2,850+',
        style: '真诚感 / 生活方式',
        niche: '精致探店 / 成都生活',
        topHooks: ['真的栓Q！为了这一口...', '家人们谁懂啊', '本来只是路过...', '被骗了！这家店居然...']
      });
      setAccountStatus('connected');
    }, 2500);
  };

  const handleDisconnect = () => {
    setAccountStatus('disconnected');
    setSyncData(null);
  };

  const handleStartAnalysis = async () => {
    if (files.length === 0) {
      showToast("请先投喂原始片段！", "error");
      return;
    }
    setAppState('processing');

    try {
      const frames: string[] = [];
      const file = files[0].file;
      
      const captureFromVideo = (): Promise<void> => new Promise((resolve) => {
        const video = document.createElement('video');
        video.src = URL.createObjectURL(file);
        video.crossOrigin = 'anonymous';
        video.muted = true;
        
        video.onloadeddata = () => {
          if (video.duration > 0) {
            video.currentTime = video.duration * 0.25;
          } else {
            resolve();
          }
        };
        
        let frameCount = 0;
        video.onseeked = () => {
          const canvas = document.createElement('canvas');
          const scale = Math.min(800 / video.videoWidth, 800 / video.videoHeight, 1);
          canvas.width = video.videoWidth * scale;
          canvas.height = video.videoHeight * scale;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            frames.push(canvas.toDataURL('image/jpeg', 0.8));
          }
          frameCount++;
          if (frameCount === 1) {
            video.currentTime = video.duration * 0.75;
          } else {
            resolve();
          }
        };
        video.onerror = () => resolve();
      });

      const captureFromImage = (): Promise<void> => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
           if (e.target?.result && typeof e.target.result === 'string') {
              frames.push(e.target.result);
           }
           resolve();
        };
        reader.onerror = () => resolve();
        reader.readAsDataURL(file);
      });

      if (file.type.startsWith('video/')) {
         await captureFromVideo();
      } else if (file.type.startsWith('image/')) {
         await captureFromImage();
      }

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frames })
      });

      if (!res.ok) {
        throw new Error('API Request Failed');
      }

      const result = await res.json();
      
      setAnalysisResult({
        hooks: result.hooks || [{ id: '01', title: '分析结果', content: '未能生成Hook', impact: 90 }],
        caption: result.caption || "未能生成正文",
        tags: result.tags || coreAnchors.filter(a => a.active).map(a => a.label)
      });
      setAppState('result');
      showToast('底层视觉 DNA 提取完毕！', 'success');

    } catch (err) {
      console.error(err);
      // fallback
      setAnalysisResult({
        hooks: [
          { id: '01', title: '分析结果', content: '“这是我遇到最震撼的一幕...”', impact: 95 }
        ],
        caption: "由于环境未配置 <br/>Gemini API Key，当前展示模拟的图文混排结构。您可以直接在这里<br/><br/><img src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' class='rich-img' style='max-width:100%;border-radius:0.5rem;margin:0.5rem 0' /><br/><br/>插入图片。快来试试吧！",
        tags: ["默认模拟标签", ...coreAnchors.filter(a => a.active).map(a => a.label)]
      });
      setAppState('result');
      showToast('使用本地回退模式展示结果。', 'info');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'history': return <HistoryPage setView={setCurrentView} />;
      case 'export': return <ExportCenterPage setView={setCurrentView} showToast={showToast} />;
      case 'help': return <HelpCenterPage />;
      case 'demo': return <DemoCenterPage />;
      case 'lab': return <KnowledgeHub />;
      default: return (
        <>
          <Hero />
          
          <div className="max-w-7xl mx-auto px-6 space-y-32">
            <section id="identity" className="scroll-mt-24">
               <div className="text-center mb-16">
                 <h2 className="text-sm font-bold text-brand uppercase tracking-[0.3em] mb-4">Phase 01</h2>
                 <h3 className="text-4xl font-display font-bold text-gray-900 tracking-tight text-balance">建立您的专属创作 DNA 画像</h3>
               </div>
               <UserPersona 
                 status={accountStatus} 
                 syncData={syncData} 
                 onConnect={handleConnect} 
                 onDisconnect={handleDisconnect} 
                 showToast={showToast}
                 setSyncData={setSyncData}
                 setAccountStatus={setAccountStatus}
               />
            </section>

            <section id="workspace" className="scroll-mt-24">
               <div className="text-center mb-16">
                 <h2 className="text-sm font-bold text-brand uppercase tracking-[0.3em] mb-4">Phase 02</h2>
                 <h3 className="text-4xl font-display font-bold text-gray-900 tracking-tight text-balance">投喂原始素材并深度决策</h3>
               </div>
               <WorkspaceLayout 
                 appState={appState} 
                 onStart={handleStartAnalysis} 
                 files={files}
                 setFiles={setFiles}
                 strategyWeights={strategyWeights}
                 setStrategyWeights={setStrategyWeights}
                 coreAnchors={coreAnchors}
                 setCoreAnchors={setCoreAnchors}
                 analysisResult={analysisResult}
                 showToast={showToast}
               />
            </section>

            {appState === 'result' && analysisResult && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-32"
              >
                 <VideoPreviewArea 
                   analysisResult={analysisResult} 
                   setAnalysisResult={setAnalysisResult}
                   files={files} 
                   showToast={showToast}
                   strategyWeights={strategyWeights}
                 />
                 <TrendSection />
              </motion.div>
            )}

            <KnowledgeHub />
            <FAQSection />
          </div>
        </>
      );
    }
  };

  return (
    <div className="min-h-screen bg-bg-main selection:bg-brand selection:text-white overflow-x-hidden">
      <ToastContainer toasts={toasts} />
      <Navbar 
        status={accountStatus} 
        onConnect={handleConnect} 
        currentView={currentView}
        setView={setCurrentView}
      />
      
      <main>
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}
