import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Home, History, Search, User, BarChart2 } from "lucide-react";

const queryClient = new QueryClient();

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isOnline, setIsOnline] = useState(false);
  const [showNetworkStatus, setShowNetworkStatus] = useState(false);

  useEffect(() => {
    const checkNetwork = async () => {
      try {
        await fetch('https://www.google.com/favicon.ico', { method: 'HEAD', mode: 'no-cors' });
        setIsOnline(true);
        setTimeout(onComplete, 800); // Small delay to show connected status
      } catch (e) {
        setIsOnline(false);
      }
    };

    const timer1 = setTimeout(() => setShowNetworkStatus(true), 9500);
    const timer2 = setTimeout(() => {
      checkNetwork();
      const interval = setInterval(checkNetwork, 2000);
      return () => clearInterval(interval);
    }, 6000);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [onComplete]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black transition-opacity duration-800">
      <svg viewBox="0 0 1000 420" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[900px] h-auto">
        <g className="truck-group">
          <g transform="translate(78, 192)">
            <defs>
              <linearGradient id="truckGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6d28d9"/>
                <stop offset="25%" stopColor="#db2777"/>
                <stop offset="45%" stopColor="#dc2743"/>
                <stop offset="70%" stopColor="#f77737"/>
                <stop offset="100%" stopColor="#feda75"/>
              </linearGradient>
            </defs>
            <rect fill="url(#truckGradient)" x="5" y="-48" width="62" height="55" rx="5"/>
            <rect fill="#00e0ff" x="15" y="-42" width="28" height="24" rx="2"/>
            <rect fill="#1f1f1f" x="65" y="-45" width="138" height="52" rx="4"/>
            <line stroke="#333" strokeWidth="6" x1="72" y1="-37" x2="197" y2="-37"/>
            <line stroke="#333" strokeWidth="6" x1="72" y1="3" x2="197" y2="3"/>
            <circle fill="#0f0f0f" cx="32" cy="66" r="19"/>
            <circle fill="#2a2a2a" cx="32" cy="66" r="13"/>
            <circle fill="#444" cx="32" cy="66" r="7"/>
            <circle fill="#0f0f0f" cx="135" cy="66" r="19"/>
            <circle fill="#2a2a2a" cx="135" cy="66" r="13"/>
            <circle fill="#444" cx="135" cy="66" r="7"/>
          </g>
        </g>
        <text className="dragged-d" x="280" y="265">D</text>
        <text className="letter letter-e1" x="390" y="265">E</text>
        <text className="letter letter-l"  x="445" y="265">L</text>
        <text className="letter letter-i"  x="490" y="265">I</text>
        <text className="letter letter-v"  x="535" y="265">V</text>
        <text className="letter letter-e2" x="585" y="265">E</text>
        <text className="letter letter-r"  x="635" y="265">R</text>
      </svg>
      
      {showNetworkStatus && (
        <>
          <div className="loading-dots absolute top-[52%] left-1/2 -translate-x-1/2 flex gap-[14px] mt-[80px]">
            <div className="dot w-[14px] h-[14px] bg-white rounded-full"></div>
            <div className="dot w-[14px] h-[14px] bg-white rounded-full"></div>
            <div className="dot w-[14px] h-[14px] bg-white rounded-full"></div>
          </div>

          <div className="absolute bottom-10 text-[14px] text-white/60 text-center opacity-0 animate-[showDots_0.7s_forwards]">
            <span className={`status-dot inline-block w-2 h-2 rounded-full mr-2 ${isOnline ? 'online bg-[#4ade80]' : 'bg-white'}`}></span>
            <span>{isOnline ? 'Connected ✓' : 'Waiting for connection...'}</span>
          </div>
        </>
      )}
    </div>
  );
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'history', icon: History, label: 'Notification' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' }
  ];

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-black text-white overflow-hidden">
      <div className="h-[60px] flex items-center justify-between px-5 border-b border-white/10 z-10">
        <div className="text-2xl font-black tracking-tighter">Deliver</div>
        <button 
          onClick={() => alert('Login button clicked! 🚚')}
          className="px-6 py-2 text-[15px] font-semibold text-white bg-transparent border-[1.5px] border-white/70 rounded-full cursor-pointer transition-all duration-300 hover:border-white hover:bg-white/10"
        >
          Login
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-5 text-center flex-col opacity-70">
        <h2 className="text-3xl font-bold mb-4">Your Deliver Dashboard</h2>
        <p className="text-xl font-light">(Home Feed / Map / Orders will go here)</p>
        <p className="mt-4 text-sm font-medium tracking-widest text-[#00e0ff] uppercase">Currently viewing: {activeTab}</p>
      </div>

      <div className="h-[100px] bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-[30px] border-t border-white/15 flex items-center justify-around px-5 relative z-10 gap-3 pb-safe">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer transition-all duration-300 p-3 rounded-3xl flex-1 backdrop-blur-[20px] border-[1.2px]
                ${isActive 
                  ? 'text-white bg-white/20 border-white/30 shadow-[0_8px_32px_0_rgba(255,255,255,0.15)]' 
                  : 'text-white/70 bg-white/10 border-white/15 hover:text-white hover:bg-white/15 hover:border-white/25 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]'
                }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MainApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  const handleSplashComplete = () => {
    setFadingOut(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 800);
  };

  return (
    <div className="relative w-full h-[100dvh] bg-black overflow-hidden font-sans">
      {showSplash && (
        <div className={`absolute inset-0 transition-opacity duration-800 z-50 ${fadingOut ? 'opacity-0' : 'opacity-100'}`}>
          <SplashScreen onComplete={handleSplashComplete} />
        </div>
      )}
      
      <div className={`absolute inset-0 transition-opacity duration-800 ${!showSplash ? 'opacity-100' : 'opacity-0'}`}>
        {!showSplash && <Dashboard />}
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={MainApp} />
            <Route path="/:rest*" component={MainApp} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
