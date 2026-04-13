import React, { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Home, Bell, Search, User, BarChart2, MapPin, PackageCheck, RadioTower, Truck, Settings, MoreHorizontal, ArrowLeft, Share2, Check, Bookmark, Heart, Play, Edit3 } from "lucide-react";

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

function LoginScreen({ onBack }: { onBack: () => void }) {
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [showSignUpForm, setShowSignUpForm] = useState(false);

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,224,255,0.16),transparent_34%),radial-gradient(circle_at_50%_88%,rgba(247,119,55,0.18),transparent_30%)]" />
      <button
        onClick={onBack}
        className="absolute left-5 top-5 z-20 rounded-full border border-white/45 bg-black/15 px-5 py-2 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:bg-white/15"
      >
        Back
      </button>

      <div className="relative z-10 flex flex-1 flex-col items-center px-8 pb-8 pt-28 text-center">
        <div className="mt-16">
          <h1 className="font-serif text-5xl font-bold italic tracking-wide drop-shadow-lg sm:text-6xl">
            Deliver
          </h1>
          <div className="mx-auto mt-8 h-px w-40 bg-white/85" />
          <p className="mx-auto mt-7 max-w-md font-serif text-2xl italic leading-snug text-white drop-shadow-md sm:text-3xl">
            Bringing humanity together
          </p>
        </div>

        {showSignInForm ? (
          <div className="mt-auto w-full max-w-xl rounded-[32px] border border-white/15 bg-white/[0.06] p-6 text-left shadow-[0_0_45px_rgba(0,224,255,0.14)] backdrop-blur-xl">
            <h2 className="text-3xl font-black tracking-tight">Welcome back</h2>
            <p className="mt-2 text-sm text-white/55">Sign in to continue with Deliver.</p>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-white/70">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-cyan-300/70"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-white/70">Password</span>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-cyan-300/70"
                />
              </label>
            </div>

            <button className="mt-6 w-full rounded-full bg-white px-8 py-4 text-xl font-bold text-black transition-all duration-300 hover:bg-white/90">
              Continue
            </button>
            <button
              onClick={() => setShowSignInForm(false)}
              className="mt-4 w-full rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/70 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              Back to login options
            </button>
          </div>
        ) : showSignUpForm ? (
          <div className="mt-auto w-full max-w-xl rounded-[32px] border border-white/15 bg-white/[0.06] p-6 text-left shadow-[0_0_45px_rgba(0,224,255,0.14)] backdrop-blur-xl">
            <h2 className="text-3xl font-black tracking-tight">Create account</h2>
            <p className="mt-2 text-sm text-white/55">Join Deliver and start moving with us.</p>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-white/70">Full name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-cyan-300/70"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-white/70">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-cyan-300/70"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-white/70">Password</span>
                <input
                  type="password"
                  placeholder="Create a password"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-black/50 px-5 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-cyan-300/70"
                />
              </label>
            </div>

            <button className="mt-6 w-full rounded-full bg-white px-8 py-4 text-xl font-bold text-black transition-all duration-300 hover:bg-white/90">
              Create account
            </button>
            <button
              onClick={() => setShowSignUpForm(false)}
              className="mt-4 w-full rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/70 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              Back to login options
            </button>
          </div>
        ) : (
          <div className="mt-auto w-full max-w-xl space-y-4">
            <button
              onClick={() => setShowSignUpForm(true)}
              className="w-full rounded-full border-2 border-white bg-white/5 px-8 py-4 text-2xl font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
            >
              Sign up with email
            </button>
            <button
              onClick={() => setShowSignInForm(true)}
              className="w-full rounded-full border-2 border-white bg-white/5 px-8 py-4 text-2xl font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
            >
              Sign in
            </button>
            <button className="w-full rounded-full bg-white px-8 py-4 text-2xl font-bold text-black transition-all duration-300 hover:bg-white/90">
              Sign in with Apple
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileTab, setProfileTab] = useState('delivery');
  const [deliveryTab, setDeliveryTab] = useState('mine');
  const [profileSearch, setProfileSearch] = useState('');
  const [connectionView, setConnectionView] = useState<'followers' | 'following' | null>(null);
  const [profile, setProfile] = useState({
    displayName: 'almawontmiss',
    username: '@almawontmiss',
    bio: 'Just here to miss nothing\nDaily drops • Fashion • Lifestyle • Vibes only',
    dob: '2000-01-15',
    signupYear: '2024'
  });
  const [draftProfile, setDraftProfile] = useState(profile);

  const deliveries = [
    {
      title: 'Morning delivery run completed across Lekki route.',
      meta: 'iPhone • 12m',
      detail: '12 parcels delivered, 2 priority drop-offs completed ahead of ETA.',
      likes: 245
    },
    {
      title: 'New lifestyle drop is moving through the city today.',
      meta: 'Android • 1h',
      detail: 'Fashion boxes, creator packs, and same-day requests are live.',
      likes: 89
    },
    {
      title: 'Weekend store pickup slots are now open.',
      meta: 'Web • 4h',
      detail: 'Book a pickup, track it, and keep your buyers updated in real time.',
      likes: 132
    }
  ];

  const replies = [
    {
      title: 'Replied to Route HQ',
      meta: '2h',
      detail: 'Confirmed the rider can switch from gate A to gate B for faster access.'
    },
    {
      title: 'Replied to Customer Care',
      meta: '7h',
      detail: 'Shared delivery proof and updated the buyer with a new ETA.'
    }
  ];

  const storeItems = [
    ['Creator Pack', 'Fashion • 24 deliveries', 'from-emerald-300 to-cyan-600'],
    ['Daily Drop', 'Lifestyle • 18 deliveries', 'from-orange-300 to-pink-600'],
    ['Vibes Box', 'Limited • 9 deliveries', 'from-violet-300 to-blue-600'],
    ['Express Run', 'Same day • 31 deliveries', 'from-yellow-300 to-orange-600']
  ];

  const saved = deliveries.slice(0, 2);
  const liked = deliveries.slice(1);
  const followers = [
    { name: 'Rider 27', username: '@rider27', note: 'Express driver • 248 successful drops', initials: 'R2' },
    { name: 'Route HQ', username: '@routehq', note: 'Smart route updates and dispatch alerts', initials: 'RH' },
    { name: 'Style Buyer', username: '@stylebuyer', note: 'Fashion customer • same-day pickup fan', initials: 'SB' },
    { name: 'Lekki Hub', username: '@lekkihub', note: 'Local pickup station and delivery desk', initials: 'LH' },
    { name: 'Dropmate', username: '@dropmate', note: 'Package tracker and fleet partner', initials: 'DM' },
    { name: 'City Runner', username: '@cityrunner', note: 'Fast city courier across downtown routes', initials: 'CR' }
  ];
  const following = [
    { name: 'Dispatch Live', username: '@dispatchlive', note: 'Real-time operation room updates', initials: 'DL' },
    { name: 'Daily Fashion', username: '@dailyfashion', note: 'Creator drops and style shipments', initials: 'DF' },
    { name: 'Express Hub', username: '@expresshub', note: 'Same-day logistics and pickup slots', initials: 'EH' },
    { name: 'Creator Store', username: '@creatorstore', note: 'Storefront for creator-led deliveries', initials: 'CS' }
  ];
  const profileStats = [
    { value: deliveries.length.toLocaleString(), label: 'Delivers' },
    { value: deliveries.reduce((total, delivery) => total + delivery.likes, 0).toLocaleString(), label: 'Likes' },
    { value: followers.length.toLocaleString(), label: 'Followers', view: 'followers' as const },
    { value: following.length.toLocaleString(), label: 'Following', view: 'following' as const }
  ];
  const searchableItems = [...deliveries, ...replies].filter((item) =>
    `${item.title} ${item.detail}`.toLowerCase().includes(profileSearch.trim().toLowerCase())
  );

  const openEdit = () => {
    setDraftProfile(profile);
    setIsEditing(true);
  };

  const saveProfile = () => {
    setProfile(draftProfile);
    setIsEditing(false);
  };

  const renderDeliveryList = (items: typeof deliveries) => (
    <div className="divide-y divide-zinc-800">
      {items.map((item) => (
        <article key={item.title} className="p-5 transition-all duration-300 hover:bg-zinc-900/70">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-cyan-500 text-sm font-black text-black">
              AW
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-bold text-white">{profile.displayName}</p>
                <Check size={16} className="text-emerald-400" />
                <span className="text-sm text-zinc-500">{item.meta}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              {'likes' in item && <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">{item.likes.toLocaleString()} likes</p>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  const renderConnectionList = (title: string, users: typeof followers) => (
    <div>
      <div className="flex items-center gap-3 border-b border-zinc-800 px-5 py-4">
        <button
          onClick={() => setConnectionView(null)}
          className="rounded-full p-2 transition-all duration-300 hover:bg-zinc-900"
        >
          <ArrowLeft size={21} />
        </button>
        <div>
          <h2 className="text-xl font-black">{title}</h2>
          <p className="text-xs text-zinc-500">{users.length} people</p>
        </div>
      </div>
      <div className="divide-y divide-zinc-800">
        {users.map((user) => (
          <article key={user.username} className="flex items-center gap-4 p-5 transition-all duration-300 hover:bg-zinc-900/70">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-emerald-400 to-orange-300 text-sm font-black text-black">
              {user.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-black text-white">{user.name}</p>
                <Check size={15} className="shrink-0 text-emerald-400" />
              </div>
              <p className="text-sm text-zinc-500">{user.username}</p>
              <p className="mt-1 text-sm leading-snug text-zinc-400">{user.note}</p>
            </div>
            <button className="rounded-full border border-zinc-600 px-4 py-2 text-xs font-bold transition-all duration-300 hover:border-white hover:bg-white hover:text-black">
              View
            </button>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full w-full max-w-3xl overflow-hidden rounded-[30px] border border-zinc-800 bg-[#0a0a0a] text-left text-white shadow-[0_0_45px_rgba(0,224,255,0.08)]">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-[#0a0a0a] px-5 py-3">
        <button className="rounded-full p-2 transition-all duration-300 hover:bg-zinc-900">
          <ArrowLeft size={22} />
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-black tracking-tight">{profile.displayName}</h1>
        </div>
        <button className="rounded-full p-2 transition-all duration-300 hover:bg-zinc-900">
          <Share2 size={22} />
        </button>
      </div>

      <div className="h-[calc(100%-57px)] overflow-y-auto">
        {connectionView === 'followers' ? (
          renderConnectionList('Followers', followers)
        ) : connectionView === 'following' ? (
          renderConnectionList('Following', following)
        ) : isEditing ? (
          <div className="p-6">
            <h2 className="text-2xl font-black">Edit Profile</h2>
            <div className="mt-6 rounded-3xl bg-zinc-900 p-5">
              {[
                ['Display Name', 'displayName', 'text'],
                ['Username', 'username', 'text'],
                ['Date of Birth', 'dob', 'date'],
                ['Signup Year', 'signupYear', 'number']
              ].map(([label, key, type]) => (
                <label key={key} className="mb-4 block">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">{label}</span>
                  <input
                    type={type}
                    value={draftProfile[key as keyof typeof draftProfile]}
                    disabled={key === 'signupYear'}
                    onChange={(event) => setDraftProfile({ ...draftProfile, [key]: event.target.value })}
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition-all duration-300 focus:border-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </label>
              ))}
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Bio</span>
                <textarea
                  value={draftProfile.bio}
                  onChange={(event) => setDraftProfile({ ...draftProfile, bio: event.target.value })}
                  className="mt-2 min-h-24 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition-all duration-300 focus:border-emerald-400"
                />
              </label>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={saveProfile} className="rounded-xl bg-emerald-400 px-4 py-3 font-bold text-black transition-all duration-300 hover:bg-emerald-500">
                  Save Changes
                </button>
                <button onClick={() => setIsEditing(false)} className="rounded-xl bg-zinc-800 px-4 py-3 font-bold text-white transition-all duration-300 hover:bg-zinc-700">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-zinc-800 px-6 pb-6 pt-6">
              <div className="flex items-end gap-4">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-red-500 bg-gradient-to-br from-lime-200 to-emerald-500 text-4xl font-black text-black">
                  AW
                </div>
                <div className="mb-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-3xl font-black">{profile.displayName}</h2>
                    <Check size={21} className="text-emerald-400" />
                    <span className="rounded border border-zinc-600 px-2 py-1 text-[9px] text-zinc-500">Joined {profile.signupYear}</span>
                  </div>
                  <p className="text-zinc-400">{profile.username} • Creator</p>
                </div>
              </div>

              <p className="mt-5 whitespace-pre-line leading-relaxed text-zinc-300">{profile.bio}</p>

              <div className="mt-6 rounded-2xl bg-zinc-900 p-4">
                <div className="grid grid-cols-4 gap-4 text-center">
                  {profileStats.map((stat) => (
                    <button
                      key={stat.label}
                      onClick={() => stat.view && setConnectionView(stat.view)}
                      className={`rounded-xl py-2 transition-all duration-300 ${
                        stat.view ? 'cursor-pointer hover:bg-zinc-800' : 'cursor-default'
                      }`}
                    >
                      <p className="text-xl font-black">{stat.value}</p>
                      <p className="text-xs text-zinc-400">{stat.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={openEdit} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-zinc-600 px-6 py-2 text-sm font-bold transition-all duration-300 hover:border-white">
                <Edit3 size={16} />
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-4 border-b border-zinc-800">
              {[
                ['delivery', 'Delivery', Truck],
                ['flap', 'Flap', Bookmark],
                ['likes', 'Likes', Heart],
                ['search', 'Search', Search]
              ].map(([id, label, Icon]) => (
                <button
                  key={id as string}
                  onClick={() => setProfileTab(id as string)}
                  className={`flex items-center justify-center gap-1 border-b-4 py-4 text-sm font-bold transition-all duration-300 ${
                    profileTab === id ? 'border-red-500 text-white' : 'border-transparent text-zinc-500'
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{label as string}</span>
                </button>
              ))}
            </div>

            {profileTab === 'delivery' && (
              <>
                <div className="grid grid-cols-3 border-b border-zinc-800 px-5">
                  {[
                    ['mine', 'My Deliveries'],
                    ['replied', 'Replied'],
                    ['store', 'Store']
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setDeliveryTab(id)}
                      className={`border-b-2 py-4 text-sm font-bold transition-all duration-300 ${
                        deliveryTab === id ? 'border-blue-500 text-white' : 'border-transparent text-zinc-500'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {deliveryTab === 'mine' && renderDeliveryList(deliveries)}
                {deliveryTab === 'replied' && renderDeliveryList(replies)}
                {deliveryTab === 'store' && (
                  <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
                    {storeItems.map(([title, meta, accent]) => (
                      <div key={title} className={`group relative aspect-[9/16] overflow-hidden rounded-[20px] bg-gradient-to-br ${accent} transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(34,197,94,0.25)]`}>
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                            <Play size={26} fill="white" />
                          </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4">
                          <p className="text-lg font-black">{title}</p>
                          <p className="text-xs text-zinc-300">{meta}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {profileTab === 'flap' && renderDeliveryList(saved)}
            {profileTab === 'likes' && renderDeliveryList(liked)}
            {profileTab === 'search' && (
              <div className="p-6">
                <input
                  value={profileSearch}
                  onChange={(event) => setProfileSearch(event.target.value)}
                  placeholder="Search deliveries, users, and more..."
                  className="mb-4 w-full rounded-[20px] border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-emerald-400"
                />
                {renderDeliveryList(searchableItems)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogin, setShowLogin] = useState(false);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'notification', icon: Bell, label: 'Notification' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' }
  ];

  const notificationSections = [
    {
      title: 'Highlights',
      items: [
        {
          initials: 'DA',
          title: 'Dispatch AI assigned van 27 to your downtown express order.',
          time: '13s',
          detail: 'Priority route confirmed',
          badge: 'Live',
          accent: 'from-cyan-300 to-blue-500'
        },
        {
          initials: 'RF',
          title: 'Route feed detected faster access through Bay Lane 4.',
          time: '7h',
          detail: 'ETA reduced by 6 minutes',
          badge: 'ETA',
          accent: 'from-orange-300 to-pink-500'
        },
        {
          initials: 'SC',
          title: 'Scanner checkpoint cleared package DX-4921.',
          time: '11h',
          detail: 'Cold-chain status remains stable',
          badge: 'OK',
          accent: 'from-emerald-300 to-cyan-500'
        },
        {
          initials: 'HQ',
          title: 'Hub queue suggests moving fragile parcels to line B.',
          time: '12h',
          detail: 'Recommended by operations',
          badge: 'Move',
          accent: 'from-violet-300 to-fuchsia-500'
        }
      ]
    },
    {
      title: 'Today',
      items: [
        {
          initials: 'TR',
          title: 'Truck 18 started final-mile delivery for customer zone north.',
          time: '54m',
          detail: 'Driver is 2 stops away',
          badge: 'Track',
          accent: 'from-yellow-300 to-orange-500'
        },
        {
          initials: 'AL',
          title: 'Alert: one pickup needs confirmation before loading.',
          time: '1h',
          detail: 'Tap login to verify account access',
          badge: 'Alert',
          accent: 'from-red-300 to-orange-500'
        },
        {
          initials: 'PM',
          title: 'Package manifest updated with 3 new same-day orders.',
          time: '2h',
          detail: 'Manifest synced successfully',
          badge: 'Sync',
          accent: 'from-cyan-300 to-emerald-500'
        }
      ]
    }
  ];

  const searchTabs = ['For You', 'Trending', 'News', 'Sports'];

  const searchNews = [
    {
      title: 'Express couriers expand night routes across central dispatch zones',
      meta: 'Trending now · Delivery · 8.3K posts',
      avatars: ['EC', 'DR'],
    },
    {
      title: 'Autonomous routing system cuts same-day drop-off delays by 18%',
      meta: '22 hours ago · Logistics · 3.9K posts',
      avatars: ['AI', 'RT'],
    },
    {
      title: 'Union riders pilot new cold-chain lockers for restaurant pickups',
      meta: '11 hours ago · Fleet · 32K posts',
      avatars: ['UR', 'CL'],
    },
  ];

  const searchTrends = [
    ['Trending in Nigeria', 'Timini'],
    ['Music · Trending', 'Big Wiz'],
    ['Delivery · Trending', 'Fast drop-offs'],
  ];

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredSearchNews = normalizedSearchQuery
    ? searchNews.filter((item) =>
        `${item.title} ${item.meta}`.toLowerCase().includes(normalizedSearchQuery)
      )
    : searchNews;
  const filteredSearchTrends = normalizedSearchQuery
    ? searchTrends.filter(([context, title]) =>
        `${context} ${title}`.toLowerCase().includes(normalizedSearchQuery)
      )
    : searchTrends;

  if (showLogin) {
    return <LoginScreen onBack={() => setShowLogin(false)} />;
  }

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-black text-white overflow-hidden">
      <div className="h-[60px] flex items-center justify-between px-5 border-b border-white/10 z-10">
        <div className="text-2xl font-black tracking-tighter">Deliver</div>
        <button 
          onClick={() => setShowLogin(true)}
          className="px-6 py-2 text-[15px] font-semibold text-white bg-transparent border-[1.5px] border-white/70 rounded-full cursor-pointer transition-all duration-300 hover:border-white hover:bg-white/10"
        >
          Login
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-5 text-center flex-col overflow-hidden">
        {activeTab === 'notification' ? (
          <div className="relative w-full max-w-5xl rounded-[34px] border border-cyan-300/25 bg-[#070b12]/95 p-4 sm:p-6 shadow-[0_0_55px_rgba(0,224,255,0.16)] backdrop-blur-2xl">
            <div className="absolute inset-0 rounded-[34px] bg-[radial-gradient(circle_at_15%_0%,rgba(0,224,255,0.22),transparent_30%),radial-gradient(circle_at_95%_8%,rgba(99,102,241,0.2),transparent_32%)] pointer-events-none" />
            <div className="relative flex items-center justify-between gap-3 border-b border-white/10 pb-4 text-left">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/75">Notification center</p>
                <h2 className="mt-2 text-3xl font-black tracking-tight">Delivery Updates</h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
                <Bell size={24} />
              </div>
            </div>

            <div className="relative mt-5 grid gap-5 lg:grid-cols-2">
              {notificationSections.map((section) => (
                <section key={section.title} className="rounded-[28px] border border-white/10 bg-black/35 p-4 text-left">
                  <h3 className="mb-4 text-xl font-black tracking-tight">{section.title}</h3>
                  <div className="space-y-4">
                    {section.items.map((item) => (
                      <div key={`${section.title}-${item.title}`} className="grid grid-cols-[64px_1fr_auto] items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.045] p-3 transition-all duration-300 hover:border-cyan-300/25 hover:bg-white/[0.07]">
                        <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${item.accent} p-[2px] shadow-[0_0_20px_rgba(0,224,255,0.12)]`}>
                          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#111827] text-sm font-black text-white">
                            {item.initials}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium leading-snug text-white">
                            {item.title} <span className="font-normal text-white/45">{item.time}</span>
                          </p>
                          <p className="mt-1 text-xs text-white/50">{item.detail}</p>
                        </div>
                        <div className="hidden h-12 min-w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-3 text-xs font-bold text-cyan-100 sm:flex">
                          {item.badge}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        ) : activeTab === 'search' ? (
          <div className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-[34px] border border-white/10 bg-black text-left shadow-[0_0_55px_rgba(0,224,255,0.12)]">
            <div className="flex items-center gap-4 px-4 py-4 sm:px-7">
              <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-orange-400 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#111827] text-sm font-black">DL</div>
              </div>
              <div className="flex h-12 flex-1 items-center gap-3 rounded-full border border-white/15 bg-black px-5 text-white/45 shadow-inner shadow-white/5">
                <Search size={22} />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search"
                  className="w-full bg-transparent text-lg font-medium text-white outline-none placeholder:text-white/40"
                />
              </div>
              <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-all duration-300 hover:bg-white/10">
                <Settings size={29} />
              </button>
            </div>

            <div className="grid grid-cols-4 border-b border-white/10 px-4 sm:px-7">
              {searchTabs.map((tab, index) => (
                <button
                  key={tab}
                    className={`relative py-3 text-left text-base font-black transition-colors duration-300 sm:text-lg ${
                    index === 0 ? 'text-white' : 'text-white/35'
                  }`}
                >
                  {tab}
                  {index === 0 && (
                    <span className="absolute bottom-0 left-0 h-1.5 w-24 rounded-full bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.7)]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-7">
              <h2 className="text-2xl font-black tracking-tight">Today's News</h2>
              <div className="mt-6 space-y-7">
                {filteredSearchNews.map((item) => (
                  <article key={item.title} className="group">
                    <h3 className="max-w-4xl text-lg font-black leading-tight text-white transition-colors duration-300 group-hover:text-cyan-100 sm:text-xl">
                      {item.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-3 text-sm text-white/35 sm:text-base">
                      <div className="flex -space-x-3">
                        {item.avatars.map((avatar, avatarIndex) => (
                          <div
                            key={`${item.title}-${avatar}`}
                            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-black text-[11px] font-black text-white ${
                              avatarIndex === 0
                                ? 'bg-gradient-to-br from-cyan-300 to-blue-700'
                                : 'bg-gradient-to-br from-orange-300 to-pink-700'
                            }`}
                          >
                            {avatar}
                          </div>
                        ))}
                      </div>
                      <span>{item.meta}</span>
                    </div>
                  </article>
                ))}
              </div>

                {filteredSearchNews.length === 0 && filteredSearchTrends.length === 0 && (
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
                    <p className="text-base font-semibold text-white">No results found</p>
                    <p className="mt-2 text-sm text-white/45">Try another delivery topic, route, or trend.</p>
                  </div>
                )}

              <div className="mt-8 border-t border-white/15 pt-5">
                <div className="space-y-6">
                  {filteredSearchTrends.map(([context, title]) => (
                    <div key={title} className="flex items-start justify-between gap-5">
                      <div>
                        <p className="text-base font-medium text-white/35">{context}</p>
                        <p className="mt-1 text-xl font-black text-white">{title}</p>
                      </div>
                      <button className="rounded-full p-2 text-white/45 transition-colors duration-300 hover:bg-white/10 hover:text-white">
                        <MoreHorizontal size={28} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'profile' ? (
          <ProfileSection />
        ) : (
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
        )}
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
