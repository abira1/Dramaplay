import React, { useEffect, useState } from 'react';
import { SearchIcon, BookmarkIcon } from 'lucide-react';
import { PageType } from '../../types';
interface HeaderProps {
  onNavigate: (page: PageType) => void;
  onSearch: (query: string) => void;
}
const dramaTitles = [
'Hidden Love',
'The Untamed',
'Crash Landing on You',
'Train to Busan',
'Squid Game'];

export function Header({ onNavigate, onSearch }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [placeholder, setPlaceholder] = useState('Search ');
  const [searchValue, setSearchValue] = useState('');
  // Scroll visibility logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      clearTimeout(timer);
      if (currentScrollY > lastScrollY && currentScrollY > 60) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
        timer = setTimeout(() => {
          if (window.scrollY > 60) {
            setIsVisible(false);
          }
        }, 5000);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [lastScrollY]);
  // Typing animation logic
  useEffect(() => {
    let i = 0;
    let j = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;
    const typeEffect = () => {
      const currentTitle = dramaTitles[i];
      if (isDeleting) {
        setPlaceholder('Search ' + currentTitle.substring(0, j - 1));
        j--;
        if (j === 0) {
          isDeleting = false;
          i = (i + 1) % dramaTitles.length;
        }
      } else {
        setPlaceholder('Search ' + currentTitle.substring(0, j + 1));
        j++;
        if (j === currentTitle.length) {
          isDeleting = true;
          timeout = setTimeout(typeEffect, 2000);
          return;
        }
      }
      timeout = setTimeout(typeEffect, isDeleting ? 100 : 200);
    };
    timeout = setTimeout(typeEffect, 500);
    return () => clearTimeout(timeout);
  }, []);
  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      onSearch(searchValue.trim());
    }
  };
  return (
    <header
      className={`
        flex justify-between items-center py-2 px-3 sm:px-4 md:px-12 bg-[var(--header-bg)] 
        sticky z-[2000] gap-1 sm:gap-1.5 h-[52px] sm:h-[60px] border-b border-[#33333340] shadow-md
        transition-all duration-300 ease-in-out
        ${isVisible ? 'top-0' : 'top-[-100px]'}
      `}>

      <div
        className="font-audiowide text-[20px] sm:text-[24px] md:text-[28px] text-[var(--theme-color)] uppercase cursor-pointer flex items-center leading-none tracking-wide shrink-0"
        onClick={() => onNavigate('home')}>

        DRAMA
        <span className="font-sans text-[var(--play-color)] ml-0.5 text-[13px] sm:text-[16px] md:text-[18px] font-medium opacity-90">
          play
        </span>
      </div>

      <div className="flex-grow mx-1.5 sm:mx-2.5 relative max-w-[500px] min-w-0">
        <div className="flex items-center bg-[var(--secondary-bg)] rounded-lg px-2.5 sm:px-3.5 py-1.5 border border-[#33333340] h-8 sm:h-9 transition-all duration-200 focus-within:border-[var(--theme-color)] focus-within:shadow-[0_0_0_2px_rgba(243,156,18,0.1)]">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleSearchSubmit}
            placeholder={placeholder}
            className="bg-transparent border-none text-[var(--text-color)] outline-none w-full text-[13px] font-normal placeholder:text-[#888] placeholder:font-light min-w-0"
            autoComplete="off" />

          <SearchIcon size={15} className="text-[#888] shrink-0 ml-1" />
        </div>
      </div>

      <div
        className="cursor-pointer shrink-0 p-1"
        onClick={() => onNavigate('watchlist')}>

        <BookmarkIcon
          size={18}
          className="text-[var(--text-color)] sm:w-5 sm:h-5" />

      </div>
    </header>);

}