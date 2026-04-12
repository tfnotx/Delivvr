import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Home, Bell, Search, User, BarChart2, MapPin, PackageCheck, RadioTower, Truck } from "lucide-react";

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
    { id: 'notification', icon: Bell, label: 'Notification' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' }
  ];

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-black text-white overflow-hidden">
      <div className="h-[60px] flex items-center justify-between px-5 border-b border-white/10 z-10">
        <div className="text-2xl font-black tracking-tighter">Deliver</div>
        <button 
          onClick={() => alert('Login button clicked!')}
          className="px-6 py-2 text-[15px] font-semibold text-white bg-transparent border-[1.5px] border-white/70 rounded-full cursor-pointer transition-all duration-300 hover:border-white hover:bg-white/10"
        >
          Login
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-5 text-center flex-col overflow-hidden">
        <div className="relative w-full max-w-4xl rounded-[34px] border border-cyan-300/25 bg-white/[0.06] p-5 sm:p-7 shadow-[0_0_55px_rgba(0,224,255,0.18)] backdrop-blur-2xl">
          <div className="absolute inset-0 rounded-[34px] bg-[radial-gradient(circle_at_20%_0%,rgba(0,224,255,0.24),transparent_30%),radial-gradient(circle_at_90%_15%,rgba(247,119,55,0.22),transparent_28%)] pointer-events-none" />
          <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -right-16 bottom-6 h-36 w-36 rounded-full bg-orange-400/20 blur-3xl" />

          <div className="relative grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-white/10 bg-black/45 p-5 text-left">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/80">Live command panel</p>
                  <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Deliver Dashboard</h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 shadow-[0_0_24px_rgba(0,224,255,0.25)]">
                  <Truck size={28} />
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <div className="flex items-center gap-2 text-cyan-200">
                    <PackageCheck size={18} />
                    <span className="text-xs uppercase tracking-widest">Active</span>
                  </div>
                  <p className="mt-3 text-3xl font-black">12</p>
                  <p className="text-xs text-white/55">Orders moving now</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <div className="flex items-center gap-2 text-orange-200">
                    <MapPin size={18} />
                    <span className="text-xs uppercase tracking-widest">Zone</span>
                  </div>
                  <p className="mt-3 text-3xl font-black">4.8 km</p>
                  <p className="text-xs text-white/55">Nearest driver radius</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <div className="flex items-center gap-2 text-emerald-200">
                    <RadioTower size={18} />
                    <span className="text-xs uppercase tracking-widest">Signal</span>
                  </div>
                  <p className="mt-3 text-3xl font-black">98%</p>
                  <p className="text-xs text-white/55">Fleet connection</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-cyan-300/15 bg-black/50 p-5 text-left">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Notification feed</p>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]" />
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ['Driver assigned', 'Van 27 is heading to pickup bay A3'],
                  ['Route optimized', 'Fastest lane selected for downtown drop-off'],
                  ['Package scanned', 'Cold-chain order cleared checkpoint']
                ].map(([title, detail]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="relative mt-5 text-xs font-medium uppercase tracking-[0.35em] text-cyan-100/70">Currently viewing: {activeTab}</p>
        </div>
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
