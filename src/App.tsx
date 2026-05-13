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
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type AccountStatus = 'disconnected' | 'connecting' | 'connected';
type AppState = 'idle' | 'processing' | 'result';
type View = 'home' | 'history' | 'help' | 'export' | 'demo';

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

// --- Icons & Assets ---

const BrandLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <div className={`${className} bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20`}>
    <Zap className="text-white w-2/3 h-2/3 fill-current" />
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

const UserPersona = ({ status, syncData, onConnect, onDisconnect }: { status: AccountStatus, syncData: SyncData | null, onConnect: () => void, onDisconnect: () => void }) => {
  if (status === 'disconnected') {
    return (
      <div className="relative group overflow-hidden bg-white border border-slate-100 rounded-[4rem] p-12 lg:p-24 shadow-sm hover:shadow-2xl transition-all duration-700 premium-shadow">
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
             <div className="relative flex-1 w-full group/input">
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
                立即开始学习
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

const WorkspaceLayout = ({ appState, onStart }: { appState: AppState, onStart: () => void }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<FileItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const items: FileItem[] = Array.from(newFiles).map(f => ({
      id: Math.random().toString(36).substr(2, 9),
      file: f,
      status: 'completed',
      progress: 100
    }));
    setFiles(prev => [...prev, ...items]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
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
                    <p className="text-sm text-slate-400 leading-relaxed max-w-[280px] mx-auto">支持 MP4, MOV, PDF. 单个最高 500MB，支持多片段并行投喂</p>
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
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
                        >
                          <div className="flex items-center gap-4 overflow-hidden">
                            <Video className="w-5 h-5 text-brand shrink-0" />
                            <span className="text-sm font-bold text-slate-900 truncate">{file.file.name}</span>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); removeFile(file.id); }} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-10">
                <div className="space-y-6">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">流量分发权重</h4>
                  <div className="space-y-8">
                    {[
                      { label: '商业转化', side: '自然流露', val: 75 },
                      { label: 'SEO 占坑', side: '情感共鸣', val: 35 }
                    ].map((slider, i) => (
                      <div key={i} className="space-y-4">
                         <div className="flex justify-between text-[11px] font-bold text-slate-900 uppercase tracking-tighter">
                            <span>{slider.label}</span>
                            <span className="text-slate-300">/</span>
                            <span>{slider.side}</span>
                         </div>
                         <div className="h-2 bg-slate-50 rounded-full relative overflow-hidden group/bar">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${slider.val}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="absolute h-full bg-slate-900 group-hover/bar:bg-brand transition-colors" 
                            />
                         </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                   <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">核心锚点</h4>
                   <div className="flex flex-wrap gap-3">
                      {['#精致探店', '#成都生活', '#我的私藏', '#美食分享'].map(tag => (
                        <button key={tag} className="px-6 py-3 bg-white border border-slate-100 rounded-2xl text-xs font-bold text-slate-600 hover:border-brand hover:text-brand hover:shadow-xl hover:shadow-brand/[0.03] transition-all">
                          {tag}
                        </button>
                      ))}
                      <button className="w-12 h-12 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 hover:text-brand hover:border-brand transition-all">
                        <Plus className="w-5 h-5" />
                      </button>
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

                {appState === 'result' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-10"
                  >
                     <div className="flex items-center justify-between mb-6">
                        <div className="space-y-2 text-left">
                          <h3 className="text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight">分析报告已就绪</h3>
                          <p className="text-white/40 text-lg">锁定爆款潜力的 <span className="text-brand font-bold">3</span> 个关键决策维度</p>
                        </div>
                        <div className="w-20 h-20 bg-brand/10 border border-brand/20 rounded-[2.5rem] flex items-center justify-center pulse-glow hidden sm:flex">
                           <Sparkles className="w-10 h-10 text-brand" />
                        </div>
                     </div>
                     
                     <div className="space-y-5">
                        {[
                          { id: '01', title: '冲突流：视角反差', hook: '“被骗了！这家店居然这么排骨...”', impact: '98', color: 'bg-brand' },
                          { id: '02', title: '叙事流：生活日常', hook: '“听这段声音，你就知道它有多脆”', impact: '92', color: 'bg-white/10' },
                          { id: '03', title: '搜索流：极限性价比', hook: '“15块钱吃撑，还没人知道这里”', impact: '87', color: 'bg-white/10' }
                        ].map((p, i) => (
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
                                   <p className="text-2xl font-bold group-hover:text-white transition-colors">“{p.hook}”</p>
                                </div>
                             </div>
                             <div className="flex items-center gap-12">
                                <div className="text-right">
                                   <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Impact Score</p>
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

const VideoPreviewArea = () => (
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
            通过 AI 深度渲染技术，我们为您预演在小红书真实环境下的呈现形态。确保每一帧视觉、每一句对标文案都已达到“公域捕获”级别。
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex gap-4"
        >
           <button className="px-10 py-6 bg-slate-900 text-white rounded-[2rem] font-bold flex items-center gap-4 transition-all hover:bg-black active:scale-[0.98] shadow-2xl relative overflow-hidden group">
             <span className="relative z-10">立即复制全套方案</span>
             <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform relative z-10" />
             <div className="absolute inset-0 bg-brand/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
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
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover/device:scale-105" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&auto=format&fit=crop&q=60)' }}>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                   
                   {/* Play Button with Glassmorphism */}
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform cursor-pointer group-hover/btn:bg-white/20">
                         <Play className="w-10 h-10 text-white fill-current translate-x-1" />
                      </div>
                   </div>
                   
                   {/* Bottom info */}
                   <div className="absolute bottom-20 left-6 right-16 text-white space-y-4">
                     <p className="font-bold text-lg leading-snug drop-shadow-lg">千万别来这家店，我怕你来了就不想走... 😭</p>
                     <p className="text-xs opacity-70 leading-relaxed font-light">本来只是想随便解决一顿，结果直接被这个香迷糊了！这种宝藏店真的是...</p>
                     <div className="flex gap-2">
                       {['#探店', '#成都美食'].map(t => <span key={t} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-[10px] font-bold">{t}</span>)}
                     </div>
                   </div>

                   {/* Vertical Interaction Bar */}
                   <div className="absolute right-4 bottom-32 flex flex-col items-center gap-8">
                      <div className="w-14 h-14 rounded-full border-2 border-white shadow-2xl overflow-hidden hover:scale-110 transition-transform">
                         <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" className="w-full h-full object-cover" />
                      </div>
                      {[{i: Heart, v: '2.4w'}, {i: MessageSquare, v: '1.2k'}, {i: Bookmark, v: '5.8k'}, {i: Share2, v: '分享'}].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1.5 text-white/90 cursor-pointer hover:text-brand transition-colors">
                           <item.i className="w-8 h-8 drop-shadow-xl" />
                           <span className="text-[10px] font-bold tracking-tight">{item.v}</span>
                        </div>
                      ))}
                   </div>
                </div>
                
                {/* iPhone Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-slate-900 rounded-b-3xl z-40" />
                
                {/* Bottom Navigation */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-black/40 backdrop-blur-2xl border-t border-white/10 flex items-center justify-around px-6">
                   {[Layout, Search, PlusSquare, MessageSquare, User].map((Ic, i) => (
                     <Ic key={i} className={`w-7 h-7 transition-colors ${i === 2 ? 'text-brand scale-125' : 'text-white/30 hover:text-white'}`} />
                   ))}
                </div>
             </div>
          </motion.div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-7 space-y-16">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-12 bg-[#FAF9F6] rounded-[4rem] border border-slate-100 space-y-10 shadow-sm"
              >
                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">导出清单 / DNA PACK</h4>
                 <div className="space-y-4">
                    {[
                      { name: '爆款封面 A (高点击率定制)', ext: 'PNG', size: '2.4MB' },
                      { name: 'AI 字幕流 (适配语言节奏)', ext: 'SRT', size: '12KB' },
                      { name: '4K 已切片素材 (HOOK核心)', ext: 'MOV', size: '38.5MB' },
                      { name: 'SEO 发布标签组', ext: 'TXT', size: '1KB' }
                    ].map((file, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-50 group hover:border-brand/40 transition-all hover:translate-x-2">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-brand group-hover:text-white transition-all">
                            <Download className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 group-hover:text-brand transition-colors">{file.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono tracking-widest">{file.ext} • {file.size}</p>
                          </div>
                        </div>
                        <button className="text-slate-200 hover:text-brand transition-colors"><ExternalLink className="w-5 h-5" /></button>
                      </div>
                    ))}
                 </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-12 bg-white border border-slate-100 rounded-[4rem] space-y-12 shadow-2xl premium-shadow"
              >
                 <h4 className="text-[11px] font-bold text-brand uppercase tracking-[0.3em]">AI 流量核查 / FINAL CHECK</h4>
                 <div className="space-y-6">
                    {[
                      '黄金3秒开头是否捕捉到动态张力？',
                      '主标题是否包含“情感共鸣点”？',
                      '封面文字是否有视觉盲区？',
                      '话题标签是否匹配实时流量池？',
                      '搜索关键词是否击穿核心痛点？'
                    ].map((check, i) => (
                      <div key={i} className="flex items-start gap-5 cursor-pointer group">
                         <div className={`mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all ${i < 3 ? 'bg-brand border-brand text-white' : 'border-slate-100 group-hover:border-brand/40'}`}>
                            {(i < 3) && <Check className="w-4 h-4" />}
                         </div>
                         <span className={`text-base font-medium ${i < 3 ? 'text-slate-300 line-through' : 'text-slate-700'}`}>{check}</span>
                      </div>
                    ))}
                 </div>
                 <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100/50">
                    <div className="flex items-center gap-4 mb-3">
                       <Zap className="w-5 h-5 text-brand fill-current" />
                       <span className="text-[11px] font-bold text-slate-900 uppercase tracking-widest">流量爆感预估</span>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                       “当前方案在 <span className="text-brand font-bold">#深夜食堂</span> 赛道的点击潜力已超过 94% 的同期存量内容。建议在 18:00-20:00 黄金时段发布。”
                    </p>
                 </div>
              </motion.div>
           </div>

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
                    <button className="w-full sm:w-auto px-12 py-6 bg-brand text-white rounded-[2.5rem] font-bold text-xl hover:shadow-[0_0_30px_rgba(252,53,76,0.4)] transition-all flex items-center justify-center gap-4 active:scale-[0.98]">
                       打包导出全套方案
                       <Download className="w-7 h-7" />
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

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { title: '春季穿搭：极简风格', date: '2026-05-12', niche: '时尚穿搭', status: '已完成', pkg: '已导出', color: 'bg-emerald-50 text-emerald-600' },
        { title: '成都探店：不倒翁火锅', date: '2026-05-10', niche: '美食探店', status: '进行中', pkg: '待导出', color: 'bg-amber-50 text-amber-600' },
        { title: 'AI 绘画工具评测', date: '2026-05-08', niche: '科技数码', status: '已完成', pkg: '已导出', color: 'bg-emerald-50 text-emerald-600' },
        { title: '夏日防晒霜红黑榜', date: '2026-05-05', niche: '美妆护肤', status: '已完成', pkg: '已导出', color: 'bg-emerald-50 text-emerald-600' },
      ].map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:border-brand/40 hover:shadow-2xl transition-all duration-500 premium-shadow"
        >
          <div className="flex justify-between items-start mb-8">
            <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${item.color}`}>
              {item.status}
            </div>
            <button className="p-2 text-slate-300 hover:text-brand transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-brand transition-colors">{item.title}</h3>
          <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-10">
            <span>{item.date}</span>
            <span>•</span>
            <span>{item.niche}</span>
          </div>
          
          <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-slate-300" />
              <span className="text-xs font-bold text-slate-400">{item.pkg}</span>
            </div>
            <button onClick={() => setView('export')} className="text-sm font-bold text-brand hover:underline">查看导出</button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const ExportCenterPage = () => (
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
        {[
          { title: 'RedHook_Package_2026_0512.zip', size: '42.5 MB', type: 'FULL_PACKAGE', date: '10 分钟前' },
          { title: '春季穿搭_脚本精修版.pdf', size: '1.2 MB', type: 'PDF_GUIDE', date: '2 小时前' },
          { title: '预览视频_V1_带特效.mp4', size: '18.4 MB', type: 'PREVIEW_VIDEO', date: '昨天' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-8 bg-white border border-slate-100 rounded-[2.5rem] premium-shadow hover:border-brand/20 transition-all group">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-brand/[0.04] flex items-center justify-center text-brand">
                {item.type === 'FULL_PACKAGE' ? <Layout className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>{item.size}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
            <button className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-brand transition-all flex items-center gap-3">
              下载
              <Download className="w-4 h-4" />
            </button>
          </div>
        ))}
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

const DemoCenterPage = () => (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-20">
      <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
        <Sparkles className="w-4 h-4 text-slate-400" />
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Quick Mastery</span>
      </div>
      <h2 className="text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight">产品演示中心</h2>
      <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">只需 5 分钟，解锁 AI 驱动的小红书创作全流程。</p>
    </div>

    <div className="mb-24 rounded-[4rem] overflow-hidden border border-slate-100 shadow-2xl relative group cursor-pointer">
      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&auto=format&fit=crop&q=80" alt="demo" className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-3xl flex items-center justify-center text-white border border-white/30 animate-pulse">
          <Play className="w-12 h-12 fill-white ml-2" />
        </div>
      </div>
      <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between text-white">
        <div>
          <h3 className="text-3xl font-display font-bold mb-2">主线全流程演示</h3>
          <p className="text-white/60 font-light">从素材投喂到全包导出的极致体验 / 4:20</p>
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
        <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden hover:border-brand/40 transition-all premium-shadow group">
          <div className="h-48 bg-slate-100 relative overflow-hidden">
             <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-all" />
             <div className="absolute top-4 right-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-full">{demo.time}</div>
             <Play className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all" />
          </div>
          <div className="p-8">
            <h4 className="font-bold text-slate-900 mb-2">{demo.title}</h4>
            <p className="text-sm text-slate-400 font-light leading-relaxed">{demo.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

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

const KnowledgeHub = () => (
  <section className="py-32 bg-white flex flex-col items-center">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-24">
        <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8 shadow-sm">
          <BookCard className="w-4 h-4 text-slate-400" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">Creator Academy</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8">创作者实验室</h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">让爆款不仅仅是运气。通过数据与 AI，建立可复制的个人内容生产方法论。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {[
          { title: '垂直赛道定位指南', desc: '如何确定自己的内容边界，避免风格太散导致的粉丝流失。', icon: Filter },
          { title: '小红书标题黑马公式', desc: '拆解高点击标题的 3 个核心要素：好奇、焦虑与极致利他。', icon: MessageSquare },
          { title: '爆款开头的黄金3秒', desc: '为什么前3秒决定了80%的生命周期？如何建立视觉冲突。', icon: Zap },
          { title: '关键词 SEO 埋点技巧', desc: '如何让你的内容在搜索结果中稳居前排，获取长尾垂直流量。', icon: Search },
          { title: '账号权重与分发逻辑', desc: '深度解读小红书算法：从初始流量池到全域推荐的跃迁。', icon: BarChart3 },
          { title: '内容收藏价值提升', desc: '什么样的内容会让用户“舍不得划走”并点击收藏文件夹？', icon: Bookmark },
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-10 bg-[#FAF9F6] border border-slate-100 rounded-[3rem] group hover:bg-white hover:border-brand/30 hover:shadow-2xl transition-all duration-500"
          >
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-50 flex items-center justify-center text-brand mb-8 group-hover:bg-brand group-hover:text-white transition-all shadow-sm">
              <item.icon className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-display font-bold text-slate-900 mb-4 tracking-tight">{item.title}</h4>
            <p className="text-slate-500 leading-relaxed font-light">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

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

  const handleStartAnalysis = () => {
    setAppState('processing');
    setTimeout(() => setAppState('result'), 4000);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'history': return <HistoryPage setView={setCurrentView} />;
      case 'export': return <ExportCenterPage />;
      case 'help': return <HelpCenterPage />;
      case 'demo': return <DemoCenterPage />;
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
               />
            </section>

            {appState === 'result' && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-32"
              >
                 <VideoPreviewArea />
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
