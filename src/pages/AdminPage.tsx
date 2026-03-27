import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboardIcon,
  FilmIcon,
  PlusCircleIcon,
  MegaphoneIcon,
  LogOutIcon,
  Trash2Icon,
  SaveIcon,
  CheckCircleIcon,
  XCircleIcon,
  ServerIcon,
  TvIcon,
  MenuIcon,
  XIcon,
  DatabaseIcon,
  StarIcon,
  UsersIcon,
  ShieldIcon,
  MailIcon,
  UserPlusIcon,
  LinkIcon,
  PlusIcon,
  MinusCircleIcon,
  AlertCircleIcon } from
'lucide-react';
import { useCustomMovies } from '../hooks/useCustomMovies';
import { useAdConfig } from '../hooks/useAdConfig';
import { ALLOWED_GENRES, countries } from '../data/content';
import { ContentItem, AdPlacement } from '../types';
import {
  addContentToFirebase,
  deleteContentFromFirebase,
  listenToContents,
  FirebaseContentItem
} from '../services/firebase';
// --- Admin Storage ---
const ADMIN_STORAGE_KEY = 'dp_admin_users';
const SUPER_ADMIN_KEY = 'dp_super_admin_email';
interface AdminUser {
  email: string;
  addedAt: number;
  addedBy: string;
}
function getAdminUsers(): AdminUser[] {
  try {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
function saveAdminUsers(users: AdminUser[]) {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(users));
}
function getSuperAdmin(): string {
  return localStorage.getItem(SUPER_ADMIN_KEY) || '';
}
export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState('');
  const [isChecking, setIsChecking] = useState(true);
  useEffect(() => {
    const auth = sessionStorage.getItem('dp_admin_auth');
    const email = sessionStorage.getItem('dp_admin_email');
    if (auth === 'true' && email) {
      setIsAuthenticated(true);
      setCurrentAdmin(email);
    }
    setIsChecking(false);
  }, []);
  const handleLogin = () => {
    const mockEmail = 'admin@dramaplay.com';
    if (!getSuperAdmin()) {
      localStorage.setItem(SUPER_ADMIN_KEY, mockEmail);
    }
    setIsAuthenticated(true);
    setCurrentAdmin(mockEmail);
    sessionStorage.setItem('dp_admin_auth', 'true');
    sessionStorage.setItem('dp_admin_email', mockEmail);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentAdmin('');
    sessionStorage.removeItem('dp_admin_auth');
    sessionStorage.removeItem('dp_admin_email');
  };
  if (isChecking) return <div className="min-h-screen bg-[#0a0a0a]" />;
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }
  return <AdminLayout onLogout={handleLogout} currentAdmin={currentAdmin} />;
}
// --- Mock Google Login Screen ---
function LoginScreen({ onLogin }: {onLogin: () => void;}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--theme-color)]/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="w-full max-w-[360px] bg-[#1c1e24] rounded-2xl p-8 shadow-2xl relative z-10 border border-[#2a2a2a]">

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-[var(--theme-color)]/10 rounded-xl flex items-center justify-center mx-auto mb-4 border border-[var(--theme-color)]/20">
            <FilmIcon size={28} className="text-[var(--theme-color)]" />
          </div>
          <h1 className="text-xl font-bold text-white">DramaPlay Admin</h1>
          <p className="text-[#666] text-xs mt-1.5">
            Sign in to access admin panel
          </p>
        </div>

        {/* Google Sign In Button (Mock) */}
        <button
          onClick={onLogin}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-[#3c4043] font-medium py-3 px-6 rounded-lg transition-all active:scale-[0.98] shadow-sm border border-[#dadce0]">

          {/* Google G Logo */}
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />

            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />

            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />

            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />

          </svg>
          Sign in with Google
        </button>

        <p className="text-center text-[8px] text-[#444] mt-8">
          Demo mode — no authentication required
        </p>
      </motion.div>
    </div>);

}
type TabType = 'dashboard' | 'add-movie' | 'manage-movies' | 'ads' | 'admins';
function AdminLayout({
  onLogout,
  currentAdmin



}: {onLogout: () => void;currentAdmin: string;}) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboardIcon
  },
  {
    id: 'add-movie',
    label: 'Add Movie',
    icon: PlusCircleIcon
  },
  {
    id: 'manage-movies',
    label: 'Manage Movies',
    icon: FilmIcon
  },
  {
    id: 'ads',
    label: 'Ad Manager',
    icon: MegaphoneIcon
  },
  {
    id: 'admins',
    label: 'Admin Users',
    icon: UsersIcon
  }] as
  const;
  const handleNavClick = (id: TabType) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };
  const activeLabel = navItems.find((n) => n.id === activeTab)?.label;
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col md:flex-row">
      <div className="md:hidden flex items-center justify-between bg-[#111] p-4 border-b border-[#222] sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-[var(--theme-color)]">
          <FilmIcon size={20} /> DramaPlay Admin
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white">

          {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      <div
        className={`fixed md:static inset-0 z-40 bg-[#111] border-r border-[#222] w-full md:w-64 flex flex-col transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

        <div className="hidden md:flex items-center gap-3 p-6 border-b border-[#222]">
          <div className="w-8 h-8 bg-[var(--theme-color)]/20 rounded-lg flex items-center justify-center border border-[var(--theme-color)]/30">
            <FilmIcon size={16} className="text-[var(--theme-color)]" />
          </div>
          <span className="font-bold text-lg tracking-tight">Admin Panel</span>
        </div>

        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive ? 'bg-[var(--theme-color)]/10 text-[var(--theme-color)] border-l-2 border-[var(--theme-color)]' : 'text-[#888] hover:bg-[#1a1a1a] hover:text-white border-l-2 border-transparent'}`}>

                <Icon size={18} /> {item.label}
              </button>);

          })}
        </div>

        <div className="p-4 border-t border-[#222] space-y-2">
          <div className="flex items-center gap-2.5 px-3 py-2">
            <ShieldIcon size={14} className="text-[var(--theme-color)]" />
            <span className="text-xs text-[#666] truncate flex-1">
              {currentAdmin}
            </span>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#888] hover:bg-red-500/10 hover:text-red-500 transition-colors">

            <LogOutIcon size={18} /> Sign Out
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="hidden md:flex items-center justify-between p-6 bg-[#0a0a0a] border-b border-[#1a1a1a]">
          <h2 className="text-xl font-bold">{activeLabel}</h2>
          <div className="flex items-center gap-3 text-sm text-[#888]">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />{' '}
            System Online
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -10
                }}
                transition={{
                  duration: 0.2
                }}>

                {activeTab === 'dashboard' &&
                <DashboardTab onNavigate={setActiveTab} />
                }
                {activeTab === 'add-movie' && <AddMovieTab />}
                {activeTab === 'manage-movies' && <ManageMoviesTab />}
                {activeTab === 'ads' && <AdManagerTab />}
                {activeTab === 'admins' &&
                <AdminManagementTab currentAdmin={currentAdmin} />
                }
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>);

}
// --- Admin Management Tab (Google email-based, no passwords) ---
function AdminManagementTab({ currentAdmin }: {currentAdmin: string;}) {
  const [admins, setAdmins] = useState<AdminUser[]>(getAdminUsers());
  const [newEmail, setNewEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const superAdmin = getSuperAdmin();
  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const emailVal = newEmail.trim().toLowerCase();
    if (!emailVal || !emailVal.includes('@')) {
      alert('Enter a valid email');
      return;
    }
    if (emailVal === superAdmin) {
      alert('Already super admin');
      return;
    }
    if (admins.some((a) => a.email.toLowerCase() === emailVal)) {
      alert('Already an admin');
      return;
    }
    const updated = [
    ...admins,
    {
      email: emailVal,
      addedAt: Date.now(),
      addedBy: currentAdmin
    }];

    setAdmins(updated);
    saveAdminUsers(updated);
    setNewEmail('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };
  const handleRemoveAdmin = (emailVal: string) => {
    if (!window.confirm(`Remove admin access for ${emailVal}?`)) return;
    const updated = admins.filter((a) => a.email !== emailVal);
    setAdmins(updated);
    saveAdminUsers(updated);
  };
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-1 space-y-6">
        <div className="bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-[#222] pb-4">
            <UserPlusIcon className="text-[var(--theme-color)]" /> Add Admin
          </h2>
          <form onSubmit={handleAddAdmin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                Google Email
              </label>
              <div className="relative">
                <MailIcon
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#555]" />

                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-3 text-white focus:border-[var(--theme-color)] focus:outline-none transition-colors"
                  placeholder="admin@gmail.com"
                  required />

              </div>
              <p className="text-[10px] text-[#555] mt-1.5">
                They can sign in with this Google account.
              </p>
            </div>
            <button
              type="submit"
              className="w-full bg-[var(--theme-color)] text-black font-extrabold py-3.5 rounded-lg flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all">

              <UserPlusIcon size={18} /> Add Admin
            </button>
          </form>
        </div>

        <AnimatePresence>
          {showSuccess &&
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">

              <div className="flex items-center gap-2 text-green-500 font-bold text-sm">
                <CheckCircleIcon size={18} /> Admin added! They can sign in with
                Google.
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>

      <div className="xl:col-span-2 bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-6 border-b border-[#222] pb-4 flex items-center gap-2">
          <UsersIcon className="text-[var(--theme-color)]" /> Admin Users
        </h2>

        {/* Super admin */}
        {superAdmin &&
        <div className="mb-4">
            <div className="flex items-center gap-4 p-4 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a]">
              <div className="w-10 h-10 rounded-full bg-[var(--theme-color)]/15 flex items-center justify-center border border-[var(--theme-color)]/30">
                <ShieldIcon size={18} className="text-[var(--theme-color)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm flex items-center gap-2">
                  {superAdmin}
                  <span className="text-[9px] bg-[var(--theme-color)]/20 text-[var(--theme-color)] px-2 py-0.5 rounded-full font-extrabold uppercase">
                    Super Admin
                  </span>
                </div>
                <div className="text-[11px] text-[#666] mt-0.5">
                  Google Sign-In • Cannot be removed
                </div>
              </div>
            </div>
          </div>
        }

        {admins.length === 0 ?
        <div className="text-center py-12 text-[#555]">
            <UsersIcon size={40} className="mx-auto mb-3 opacity-20" />
            <p className="text-sm font-medium">No additional admins yet.</p>
            <p className="text-xs mt-1 text-[#444]">
              Add Google emails to grant access.
            </p>
          </div> :

        <div className="space-y-3">
            {admins.map((admin) =>
          <div
            key={admin.email}
            className="flex items-center gap-4 p-4 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a] group hover:border-[#333] transition-colors">

                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <MailIcon size={16} className="text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">
                    {admin.email}
                  </div>
                  <div className="text-[10px] text-[#666] mt-0.5 flex items-center gap-2 flex-wrap">
                    <span>Added by {admin.addedBy}</span>
                    <span>•</span>
                    <span>{new Date(admin.addedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <button
              onClick={() => handleRemoveAdmin(admin.email)}
              className="p-2 text-[#444] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">

                  <Trash2Icon size={16} />
                </button>
              </div>
          )}
          </div>
        }

        <div className="mt-6 pt-4 border-t border-[#222] text-xs text-[#555] text-center">
          {admins.length + (superAdmin ? 1 : 0)} total admin
          {admins.length + (superAdmin ? 1 : 0) !== 1 ? 's' : ''} • Google
          Sign-In
        </div>
      </div>
    </div>);

}
function DashboardTab({ onNavigate }: {onNavigate: (tab: TabType) => void;}) {
  const { movies } = useCustomMovies();
  const { placements } = useAdConfig();
  const totalMovies = movies.filter((m) => m.type === 'Movie').length;
  const totalSeries = movies.filter((m) => m.type === 'Series').length;
  const activeAds = placements.filter((p) => p.isActive).length;
  // Rough estimate of storage used (localStorage limit is usually ~5MB)
  const storageUsed = Math.round(JSON.stringify(movies).length / 1024);
  const stats = [
  {
    label: 'Total Movies',
    value: totalMovies,
    icon: FilmIcon,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10'
  },
  {
    label: 'Total Series',
    value: totalSeries,
    icon: TvIcon,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10'
  },
  {
    label: 'Active Ads',
    value: activeAds,
    icon: MegaphoneIcon,
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  },
  {
    label: 'Storage Used',
    value: `${storageUsed} KB`,
    icon: DatabaseIcon,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10'
  }];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-[#161820] border border-[#222] rounded-xl p-6 flex items-center gap-4">

              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg}`}>

                <Icon size={24} className={stat.color} />
              </div>
              <div>
                <div className="text-[#888] text-xs font-bold uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </div>
            </div>);

        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="bg-[#161820] border border-[#222] rounded-xl p-6 h-fit">
          <h3 className="text-lg font-bold mb-4 border-b border-[#222] pb-3">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('add-movie')}
              className="w-full flex items-center justify-between p-4 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg hover:border-[var(--theme-color)] transition-colors group">

              <div className="flex items-center gap-3">
                <PlusCircleIcon
                  size={18}
                  className="text-[var(--theme-color)]" />

                <span className="font-medium">Add New Content</span>
              </div>
            </button>
            <button
              onClick={() => onNavigate('ads')}
              className="w-full flex items-center justify-between p-4 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg hover:border-[var(--theme-color)] transition-colors group">

              <div className="flex items-center gap-3">
                <MegaphoneIcon
                  size={18}
                  className="text-[var(--theme-color)]" />

                <span className="font-medium">Manage Ad Placements</span>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Uploads */}
        <div className="lg:col-span-2 bg-[#161820] border border-[#222] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4 border-b border-[#222] pb-3">
            <h3 className="text-lg font-bold">Recent Uploads</h3>
            <button
              onClick={() => onNavigate('manage-movies')}
              className="text-sm text-[var(--theme-color)] hover:underline">

              View All
            </button>
          </div>

          {movies.length === 0 ?
          <div className="text-center py-8 text-[#555]">
              No content uploaded yet.
            </div> :

          <div className="space-y-3">
              {movies.
            slice(-5).
            reverse().
            map((movie) =>
            <div
              key={movie.id}
              className="flex items-center gap-4 p-3 bg-[#0d0d0d] rounded-lg border border-[#222]">

                    <img
                src={movie.poster}
                alt={movie.title}
                className="w-10 h-14 object-cover rounded bg-[#222]" />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm truncate">
                        {movie.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-[#888]">
                        <span className="bg-[#222] px-1.5 py-0.5 rounded text-[var(--theme-color)]">
                          {movie.type}
                        </span>
                        <span>{movie.year}</span>
                        <span className="flex items-center gap-0.5">
                          <StarIcon
                      size={10}
                      className="text-[var(--star-yellow)] fill-[var(--star-yellow)]" />
                    {' '}
                          {movie.rating}
                        </span>
                      </div>
                    </div>
                  </div>
            )}
            </div>
          }
        </div>
      </div>
    </div>);

}
function AddMovieTab() {
  // Helper: Extract src from iframe HTML or return as-is if it's a direct URL
  const normalizeEmbedUrl = (input: string): string => {
    if (!input.trim()) return '';
    
    // Check if it's an iframe HTML tag
    const iframeMatch = input.match(/<iframe[^>]+src=["']([^"']+)["']/i);
    if (iframeMatch && iframeMatch[1]) {
      return iframeMatch[1];
    }
    
    // Otherwise return as-is (assume it's a direct URL)
    return input.trim();
  };

  const { addMovie } = useCustomMovies();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [useFirebase, setUseFirebase] = useState(true);
  
  // Form State
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('2026');
  const [rating, setRating] = useState('8.5');
  const [type, setType] = useState<'Movie' | 'Series'>('Movie');
  const [poster, setPoster] = useState('');
  const [country, setCountry] = useState(countries[1]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [imdbId, setImdbId] = useState('');
  const [embedUrl, setEmbedUrl] = useState('');
  const [serverUrls, setServerUrls] = useState<string[]>(['', '', '']);
  const [episodeUrls, setEpisodeUrls] = useState<string[]>(['']);

  const toggleGenre = (g: string) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  };

  // Dynamic episode management
  const addEpisode = () => setEpisodeUrls((prev) => [...prev, '']);
  const removeEpisode = (index: number) => {
    setEpisodeUrls((prev) => prev.filter((_, i) => i !== index));
  };
  const updateEpisode = (index: number, value: string) => {
    setEpisodeUrls((prev) => prev.map((ep, i) => i === index ? value : ep));
  };

  // Dynamic server management
  const addServer = () => setServerUrls((prev) => [...prev, '']);
  const removeServer = (index: number) => {
    setServerUrls((prev) => prev.filter((_, i) => i !== index));
  };
  const updateServer = (index: number, value: string) => {
    setServerUrls((prev) => prev.map((s, i) => i === index ? value : s));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!title || !poster) {
      setError('Title and Poster URL are required');
      return;
    }

    setIsSubmitting(true);
    const filteredServers = serverUrls.filter(Boolean);
    const filteredEpisodes = episodeUrls.filter(Boolean);

    const newMovie: Omit<ContentItem, 'id'> = {
      title,
      year: parseInt(year) || 2026,
      rating: parseFloat(rating) || 0,
      type,
      poster,
      banner: poster,
      country,
      genres: selectedGenres.length > 0 ? selectedGenres : ['Drama'],
      description: description || 'No description provided.',
      videoUrl: '',
      views: 0,
      imdbId: imdbId || undefined,
      embedUrl: embedUrl ? normalizeEmbedUrl(embedUrl) : undefined,
      serverUrls: filteredServers.length > 0 ? filteredServers : undefined,
      episodeUrls:
        type === 'Series' && filteredEpisodes.length > 0
          ? filteredEpisodes
          : undefined,
      episodes:
        type === 'Series' ? Math.max(filteredEpisodes.length, 1) : undefined
    };

    try {
      if (useFirebase) {
        // Save to Firebase
        await addContentToFirebase(
          newMovie,
          sessionStorage.getItem('dp_admin_email') || 'admin@dramaplay.com'
        );
      }
      
      // Also save to local storage for immediate availability
      addMovie(newMovie);

      // Reset form
      setTitle('');
      setPoster('');
      setServerUrls(['', '', '']);
      setEpisodeUrls(['']);
      setDescription('');
      setImdbId('');
      setEmbedUrl('');
      setSelectedGenres([]);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to save content';
      setError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl max-w-4xl">
      <div className="flex items-center justify-between mb-6 border-b border-[#222] pb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <PlusCircleIcon className="text-[var(--theme-color)]" />
          Add New Content
        </h2>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={useFirebase}
              onChange={(e) => setUseFirebase(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-[#888]">Save to Firebase</span>
          </label>
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="bg-green-500/10 text-green-500 px-3 py-1.5 rounded-md text-sm font-bold flex items-center gap-2"
              >
                <CheckCircleIcon size={16} /> Saved Successfully
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-center gap-2 text-red-500 text-sm"
        >
          <AlertCircleIcon size={16} />
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Poster Preview */}
          <div className="md:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                Poster URL
              </label>
              <input
                type="url"
                value={poster}
                onChange={(e) => setPoster(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none"
                placeholder="https://..."
                required />

            </div>
            <div className="w-full aspect-[2/3] bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg overflow-hidden flex items-center justify-center relative">
              {poster ?
              <img
                src={poster}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => e.currentTarget.style.display = 'none'} /> :


              <div className="text-[#444] flex flex-col items-center gap-2">
                  <FilmIcon size={32} />
                  <span className="text-xs font-medium">Poster Preview</span>
                </div>
              }
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="md:col-span-2 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none"
                  placeholder="Movie/Series Title"
                  required />

              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                    Year
                  </label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none" />

                </div>
                <div>
                  <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                    Rating
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none" />

                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) =>
                  setType(e.target.value as 'Movie' | 'Series')
                  }
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none">

                  <option value="Movie">Movie</option>
                  <option value="Series">Series (Drama)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                  Country
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none">

                  {countries.
                  filter((c) => c !== 'All Regions').
                  map((c) =>
                  <option key={c} value={c}>
                        {c}
                      </option>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                IMDB ID{' '}
                <span className="text-[#555] font-normal normal-case">
                  (Optional — enables auto-streaming)
                </span>
              </label>
              <input
                type="text"
                value={imdbId}
                onChange={(e) => setImdbId(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none"
                placeholder="tt1234567" />

            </div>

            {/* Embed URL — NEW */}
            <div>
              <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <LinkIcon size={12} />
                  Embed URL
                  <span className="text-[#555] font-normal normal-case">
                    (iframe URL or HTML)
                  </span>
                </span>
              </label>
              <input
                type="text"
                value={embedUrl}
                onChange={(e) => setEmbedUrl(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none font-mono text-xs"
                placeholder='https://player.example.com/embed/movie123 or <iframe src="..." frameborder="0" allowfullscreen></iframe>' />

              <p className="text-[10px] text-[#555] mt-1">
                Paste a direct embed URL or full iframe HTML tag. Examples:<br/>
                • URL: <code className="text-[#666]">https://player.example.com/embed/123</code><br/>
                • Full iframe: <code className="text-[#666]">&lt;iframe src="..." allowfullscreen&gt;&lt;/iframe&gt;</code>
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#888] mb-2 uppercase tracking-wider">
                Genres
              </label>
              <div className="flex flex-wrap gap-2">
                {ALLOWED_GENRES.slice(0, 12).map((g) =>
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGenre(g)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${selectedGenres.includes(g) ? 'bg-[var(--theme-color)]/20 border-[var(--theme-color)] text-[var(--theme-color)]' : 'bg-[#0d0d0d] border-[#2a2a2a] text-[#888] hover:border-[#555]'}`}>

                    {g}
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none h-24 resize-none"
                placeholder="Brief synopsis..." />

            </div>
          </div>
        </div>

        {/* Servers & Episodes Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#222]">
          {/* Custom Servers — Dynamic */}
          <div className="p-5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--theme-color)] flex items-center gap-2">
                <ServerIcon size={16} /> Custom Servers
              </h3>
              <button
                type="button"
                onClick={addServer}
                className="flex items-center gap-1 text-[10px] font-bold text-[var(--theme-color)] bg-[var(--theme-color)]/10 px-2.5 py-1 rounded-full hover:bg-[var(--theme-color)]/20 transition-colors">

                <PlusIcon size={12} /> Add Server
              </button>
            </div>
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {serverUrls.map((url, i) =>
              <div key={i} className="flex gap-2 items-center">
                  <span className="text-[10px] text-[#555] font-bold w-5 shrink-0 text-center">
                    {i + 1}
                  </span>
                  <input
                  type="url"
                  value={url}
                  onChange={(e) => updateServer(i, e.target.value)}
                  className="flex-1 bg-[#161820] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[var(--theme-color)] focus:outline-none"
                  placeholder={`Server ${i + 1} URL`} />

                  {serverUrls.length > 1 &&
                <button
                  type="button"
                  onClick={() => removeServer(i)}
                  className="p-1.5 text-[#444] hover:text-red-500 transition-colors shrink-0">

                      <MinusCircleIcon size={16} />
                    </button>
                }
                </div>
              )}
            </div>
          </div>

          {/* Episodes — Dynamic & Unlimited */}
          <div
            className={`p-5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl space-y-4 transition-opacity ${type === 'Movie' ? 'opacity-40 pointer-events-none' : ''}`}>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--theme-color)] flex items-center gap-2">
                <TvIcon size={16} /> Episodes
                {type === 'Series' && episodeUrls.length > 0 &&
                <span className="text-[10px] bg-[var(--theme-color)]/20 text-[var(--theme-color)] px-2 py-0.5 rounded-full font-extrabold">
                    {episodeUrls.filter(Boolean).length} added
                  </span>
                }
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const count = parseInt(
                      prompt('How many episodes to add?') || '0',
                      10
                    );
                    if (count > 0)
                    setEpisodeUrls((prev) => [
                    ...prev,
                    ...Array(count).fill('')]
                    );
                  }}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#888] bg-[#161820] px-2.5 py-1 rounded-full hover:text-white transition-colors border border-[#2a2a2a]"
                  disabled={type === 'Movie'}>

                  + Bulk
                </button>
                <button
                  type="button"
                  onClick={addEpisode}
                  className="flex items-center gap-1 text-[10px] font-bold text-[var(--theme-color)] bg-[var(--theme-color)]/10 px-2.5 py-1 rounded-full hover:bg-[var(--theme-color)]/20 transition-colors"
                  disabled={type === 'Movie'}>

                  <PlusIcon size={12} /> Add EP
                </button>
              </div>
            </div>
            <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
              {episodeUrls.map((url, i) =>
              <div key={i} className="flex gap-2 items-center">
                  <span className="text-[10px] text-[#555] font-bold w-8 shrink-0 text-center bg-[#161820] rounded py-1">
                    EP{i + 1}
                  </span>
                  <input
                  type="url"
                  value={url}
                  onChange={(e) => updateEpisode(i, e.target.value)}
                  className="flex-1 bg-[#161820] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[var(--theme-color)] focus:outline-none"
                  placeholder={`Episode ${i + 1} embed URL`}
                  disabled={type === 'Movie'} />

                  {episodeUrls.length > 1 &&
                <button
                  type="button"
                  onClick={() => removeEpisode(i)}
                  className="p-1.5 text-[#444] hover:text-red-500 transition-colors shrink-0">

                      <MinusCircleIcon size={16} />
                    </button>
                }
                </div>
              )}
            </div>
            {type === 'Series' &&
            <p className="text-[10px] text-[#555]">
                Add unlimited episode embed URLs. Each episode gets its own
                player link.
              </p>
            }
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[var(--theme-color)] text-black font-extrabold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all text-lg shadow-[0_0_20px_rgba(243,156,18,0.15)]">

          <SaveIcon size={20} />
          {isSubmitting ? 'Saving...' : 'Publish Content'}
        </button>
      </form>
    </div>);

}
function ManageMoviesTab() {
  const { movies, deleteMovie } = useCustomMovies();
  const [firebaseMovies, setFirebaseMovies] = useState<FirebaseContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [useFirebase, setUseFirebase] = useState(true);

  useEffect(() => {
    if (!useFirebase) {
      setLoading(false);
      return;
    }

    // Set up real-time listener to Firebase
    let unsubscribe: (() => void) | null = null;

    const setupListener = async () => {
      try {
        unsubscribe = listenToContents(
          (contents) => {
            setFirebaseMovies(contents);
            setLoading(false);
          },
          (err) => {
            setError(err.message);
            setLoading(false);
          }
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load content');
        setLoading(false);
      }
    };

    setupListener();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [useFirebase]);

  const handleDelete = async (contentId: string | number, title: string) => {
    if (!window.confirm(`Delete "${title}"?`)) return;

    try {
      if (useFirebase) {
        await deleteContentFromFirebase(String(contentId));
      } else {
        deleteMovie(typeof contentId === 'number' ? contentId : parseInt(contentId, 10));
      }
    } catch (err) {
      alert(
        `Failed to delete: ${err instanceof Error ? err.message : 'Unknown error'}`
      );
    }
  };

  const displayMovies = useFirebase ? firebaseMovies : movies;

  return (
    <div className="bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6 border-b border-[#222] pb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FilmIcon className="text-[var(--theme-color)]" />
          Manage Uploaded Content
        </h2>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={useFirebase}
              onChange={(e) => setUseFirebase(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-[#888]">Load from Firebase</span>
          </label>
          <span className="bg-[#222] text-[#888] px-3 py-1 rounded-full text-xs font-bold">
            {displayMovies.length} Items
          </span>
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-center gap-2 text-red-500 text-sm"
        >
          <AlertCircleIcon size={16} />
          {error}
        </motion.div>
      )}

      {useFirebase && loading ? (
        <div className="text-center py-20 text-[#555]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <DatabaseIcon size={48} className="opacity-20" />
          </motion.div>
          <p className="text-lg font-medium mt-4">Loading from Firebase...</p>
        </div>
      ) : displayMovies.length === 0 ? (
        <div className="text-center py-20 text-[#555]">
          <FilmIcon size={48} className="mx-auto mb-4 opacity-20" />
          <p className="text-lg font-medium">No custom content yet.</p>
          <p className="text-sm mt-1">
            Go to 'Add Movie' to upload your first title.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {displayMovies.map((movie) => (
            <div
              key={movie.id}
              className="bg-[#0d0d0d] rounded-xl overflow-hidden border border-[#222] group relative"
            >
              <div className="aspect-[2/3] relative">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://via.placeholder.com/300x450?text=' +
                      encodeURIComponent(movie.title);
                  }}
                />
                <div className="absolute top-2 right-2 bg-[var(--theme-color)] text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                  {movie.type}
                </div>
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDelete(movie.id, movie.title)}
                    className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <Trash2Icon size={18} />
                  </motion.button>
                </div>
              </div>
              <div className="p-3">
                <h4
                  className="font-bold text-xs truncate mb-1"
                  title={movie.title}
                >
                  {movie.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-[#888]">
                  <span>{movie.year}</span>
                  <span className="flex items-center gap-0.5">
                    <StarIcon
                      size={10}
                      className="text-[var(--star-yellow)] fill-[var(--star-yellow)]"
                    />
                    {movie.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function AdManagerTab() {
  const { placements, addPlacement, togglePlacement, deletePlacement } =
  useAdConfig();
  const [name, setName] = useState('');
  const [provider, setProvider] = useState<'adsterra' | 'custom' | 'starlink'>(
    'adsterra'
  );
  const [location, setLocation] =
  useState<AdPlacement['location']>('homepage-between');
  const [scriptCode, setScriptCode] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !scriptCode) return;
    addPlacement({
      name,
      provider,
      location,
      scriptCode,
      isActive: true
    });
    setName('');
    setScriptCode('');
  };
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      {/* Add Ad Form */}
      <div className="xl:col-span-1 bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl h-fit">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-[#222] pb-4">
          <PlusCircleIcon className="text-[var(--theme-color)]" />
          New Ad Placement
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
              Placement Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none"
              placeholder="e.g. Homepage Banner 1"
              required />

          </div>

          <div>
            <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
              Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as any)}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none">

              <option value="adsterra">Adsterra</option>
              <option value="starlink">Starlink</option>
              <option value="custom">Custom Script</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value as any)}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none">

              <option value="homepage-top">Homepage Top</option>
              <option value="homepage-between">
                Homepage Between Sections
              </option>
              <option value="player-pre">Player Pre-roll (Interstitial)</option>
              <option value="player-sidebar">Player Sidebar</option>
              <option value="footer">Global Footer</option>
              <option value="sidebar">Global Sidebar</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#888] mb-1.5 uppercase tracking-wider">
              Script / HTML Code
            </label>
            <textarea
              value={scriptCode}
              onChange={(e) => setScriptCode(e.target.value)}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:border-[var(--theme-color)] focus:outline-none font-mono text-xs h-32 resize-none"
              placeholder="<script src='...'></script>"
              required />

          </div>

          <button
            type="submit"
            className="w-full bg-[var(--theme-color)] text-black font-extrabold py-3.5 rounded-lg flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all">

            <SaveIcon size={18} />
            Save Ad
          </button>
        </form>
      </div>

      {/* Active Ads List */}
      <div className="xl:col-span-2 bg-[#161820] border border-[#222] rounded-xl p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-6 border-b border-[#222] pb-4 flex items-center gap-2">
          <MegaphoneIcon className="text-[var(--theme-color)]" />
          Manage Placements
        </h2>

        {placements.length === 0 ?
        <div className="text-center py-20 text-[#555]">
            <MegaphoneIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">No ad placements configured.</p>
          </div> :

        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#333] text-xs uppercase text-[#888]">
                  <th className="pb-3 font-bold px-4">Status</th>
                  <th className="pb-3 font-bold px-4">Name</th>
                  <th className="pb-3 font-bold px-4">Provider</th>
                  <th className="pb-3 font-bold px-4">Location</th>
                  <th className="pb-3 font-bold text-right px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {placements.map((ad) =>
              <tr
                key={ad.id}
                className="border-b border-[#222] hover:bg-[#1a1c23] transition-colors group">

                    <td className="py-4 px-4">
                      <button
                    onClick={() => togglePlacement(ad.id)}
                    className="flex items-center justify-center transition-transform active:scale-90">

                        {ad.isActive ?
                    <CheckCircleIcon
                      className="text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]"
                      size={22} /> :


                    <XCircleIcon className="text-[#555]" size={22} />
                    }
                      </button>
                    </td>
                    <td className="py-4 px-4 font-bold text-sm">{ad.name}</td>
                    <td className="py-4 px-4">
                      <span className="bg-[#222] text-[#aaa] text-[10px] px-2 py-1 rounded uppercase font-bold tracking-wider">
                        {ad.provider}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#888]">
                      {ad.location}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                    onClick={() => {
                      if (window.confirm('Delete this ad placement?'))
                      deletePlacement(ad.id);
                    }}
                    className="p-2 text-[#555] hover:text-red-500 hover:bg-red-500/10 rounded transition-colors opacity-0 group-hover:opacity-100">

                        <Trash2Icon size={18} />
                      </button>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>);

}