import React, { useEffect, useState } from 'react';
import { SplashScreen } from './components/ui/SplashScreen';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { ThemeModal } from './components/modals/ThemeModal';
import { LoginModal } from './components/modals/LoginModal';
import { ConfirmModal } from './components/modals/ConfirmModal';
import { HomePage } from './pages/HomePage';
import { MoviesPage } from './pages/MoviesPage';
import { SeriesPage } from './pages/SeriesPage';
import { TVShowsPage } from './pages/TVShowsPage';
import { LibraryPage } from './pages/LibraryPage';
import { SearchPage } from './pages/SearchPage';
import { WatchlistPage } from './pages/WatchlistPage';
import { PlayerPage } from './pages/PlayerPage';
import { PrivacyPage, DisclaimerPage, AboutPage } from './pages/InfoPages';
import { AdminPage } from './pages/AdminPage';
import { useTheme } from './hooks/useTheme';
import { useWatchlist } from './hooks/useWatchlist';
import { PageType } from './types';
export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentPlayerId, setCurrentPlayerId] = useState<number | null>(null);
  const [currentPlayerImdbId, setCurrentPlayerImdbId] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const { isLightMode, toggleLightMode, changeThemeColor } = useTheme();
  const { watchlist, toggleWatchlist, isInWatchlist, clearWatchlist } =
  useWatchlist();
  const isAdmin = currentPage === 'admin';
  // Detect /admin path on load
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path === '/admin/') {
      setCurrentPage('admin');
    }
  }, []);
  // Scroll to top on page change
  useEffect(() => {
    if (!isAdmin) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [currentPage, currentPlayerId, isAdmin]);
  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    setCurrentPlayerId(null);
    setCurrentPlayerImdbId(null);
  };
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    navigateTo('search');
  };
  const openPlayer = (id: number, imdbId?: string) => {
    setCurrentPlayerId(id);
    setCurrentPlayerImdbId(imdbId || null);
  };
  const closePlayer = () => {
    setCurrentPlayerId(null);
    setCurrentPlayerImdbId(null);
  };
  const handleClearCache = () => {
    clearWatchlist();
    setIsConfirmModalOpen(false);
    alert('Cache cleared successfully!');
    navigateTo('home');
  };
  return (
    <div className="min-h-screen flex flex-col relative w-full">
      {!isAdmin && <SplashScreen />}
      {!isAdmin && <Header onNavigate={navigateTo} onSearch={handleSearch} />}

      <main className="flex-grow w-full">
        {currentPage === 'home' && <HomePage onMovieClick={openPlayer} />}
        {currentPage === 'movies' && <MoviesPage onMovieClick={openPlayer} />}
        {currentPage === 'series' && <SeriesPage onMovieClick={openPlayer} />}
        {currentPage === 'tvshows' && <TVShowsPage onMovieClick={openPlayer} />}
        {currentPage === 'library' && <LibraryPage onMovieClick={openPlayer} />}
        {currentPage === 'search' &&
        <SearchPage query={searchQuery} onMovieClick={openPlayer} />
        }
        {currentPage === 'watchlist' &&
        <WatchlistPage watchlist={watchlist} onMovieClick={openPlayer} />
        }
        {currentPage === 'privacy' && <PrivacyPage />}
        {currentPage === 'disclaimer' && <DisclaimerPage />}
        {currentPage === 'about' && <AboutPage />}
        {isAdmin && <AdminPage />}
      </main>

      {!isAdmin && <Footer />}

      {!isAdmin &&
      <BottomNav
        activePage={currentPage}
        onNavigate={navigateTo}
        onOpenSidebar={() => setIsSidebarOpen(true)} />

      }

      {!isAdmin &&
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={navigateTo}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenConfirm={() => setIsConfirmModalOpen(true)}
        activePage={currentPage} />

      }

      {!isAdmin &&
      <ThemeModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        isLightMode={isLightMode}
        onToggleLightMode={toggleLightMode}
        onChangeColor={changeThemeColor} />

      }

      {!isAdmin &&
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)} />

      }

      {!isAdmin &&
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleClearCache} />

      }

      {!isAdmin && currentPlayerId !== null &&
      <PlayerPage
        movieId={currentPlayerId}
        imdbId={currentPlayerImdbId}
        onClose={closePlayer}
        onMovieClick={openPlayer}
        isInWatchlist={isInWatchlist}
        toggleWatchlist={toggleWatchlist} />

      }
    </div>);

}