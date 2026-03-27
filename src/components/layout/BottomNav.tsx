import React from 'react';
import {
  HomeIcon,
  ClapperboardIcon,
  MenuIcon,
  MonitorPlayIcon,
  LayersIcon } from
'lucide-react';
import { PageType } from '../../types';
interface BottomNavProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenSidebar: () => void;
}
export function BottomNav({
  activePage,
  onNavigate,
  onOpenSidebar
}: BottomNavProps) {
  const navItems = [
  {
    id: 'home',
    icon: HomeIcon,
    label: 'Home',
    action: () => onNavigate('home')
  },
  {
    id: 'movies',
    icon: ClapperboardIcon,
    label: 'Movies',
    action: () => onNavigate('movies')
  },
  {
    id: 'menu',
    icon: MenuIcon,
    label: 'Menu',
    action: onOpenSidebar
  },
  {
    id: 'series',
    icon: MonitorPlayIcon,
    label: 'Series',
    action: () => onNavigate('series')
  },
  {
    id: 'library',
    icon: LayersIcon,
    label: 'Library',
    action: () => onNavigate('library')
  }];

  return (
    <div className="fixed bottom-0 w-full bg-[var(--header-bg)] flex justify-around pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] z-[2001] shadow-[0_-5px_20px_rgba(0,0,0,0.3)] md:w-[500px] md:left-1/2 md:-translate-x-1/2 md:rounded-t-[30px] md:border-x md:border-t md:border-[#333]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
        activePage === item.id ||
        activePage === 'tvshows' && item.id === 'series';
        return (
          <div
            key={item.id}
            onClick={item.action}
            className={`
              text-center text-[9px] sm:text-[10px] flex-1 cursor-pointer transition-all duration-200 font-medium py-1 rounded-[20px]
              ${isActive ? 'text-[var(--theme-color)] font-bold -translate-y-0.5 drop-shadow-[0_2px_5px_rgba(243,156,18,0.3)]' : 'text-[#777]'}
            `}>

            <Icon className="block mx-auto mb-0.5" size={17} />
            <div>{item.label}</div>
          </div>);

      })}
    </div>);

}