import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UserIcon,
  HomeIcon,
  FilmIcon,
  TvIcon,
  VideoIcon,
  LayersIcon,
  ShieldHalfIcon,
  ScaleIcon,
  InfoIcon,
  PaletteIcon,
  Trash2Icon } from
'lucide-react';
import { PageType } from '../../types';
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageType) => void;
  onOpenLogin: () => void;
  onOpenTheme: () => void;
  onOpenConfirm: () => void;
  activePage: PageType;
}
export function Sidebar({
  isOpen,
  onClose,
  onNavigate,
  onOpenLogin,
  onOpenTheme,
  onOpenConfirm,
  activePage
}: SidebarProps) {
  const handleNav = (page: PageType) => {
    onNavigate(page);
    onClose();
  };
  const MenuItem = ({ icon: Icon, label, page, action, isActive }: any) =>
  <div
    className={`
        flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors duration-200 text-[var(--card-text)] border-l-4 border-transparent
        hover:bg-transparent
        ${isActive ? 'bg-[var(--theme-color)] !text-black !border-white' : ''}
      `}
    onClick={action || (() => handleNav(page))}>

      <Icon
      size={16}
      className={`w-5 ${isActive ? 'text-black' : 'text-[var(--theme-color)]'}`} />

      <span className="text-[13px] font-medium">{label}</span>
    </div>;

  const Divider = () => <div className="h-[1px] bg-[#333] my-2 mx-4"></div>;
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 bg-black/80 z-[3000]"
          onClick={onClose} />

          <motion.div
          initial={{
            x: '-100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '-100%'
          }}
          transition={{
            type: 'tween',
            duration: 0.3
          }}
          className="fixed top-0 left-0 w-1/2 max-w-[280px] h-full bg-[var(--bg-color)] z-[3001] border-r border-[#333] overflow-y-auto shadow-[5px_0_25px_rgba(0,0,0,0.5)]">

            <div className="bg-gradient-to-br from-[var(--secondary-bg)] to-[var(--bg-color)] p-4 text-center border-b border-[#333]">
              <div className="w-12 h-12 rounded-full bg-[var(--theme-color)] flex items-center justify-center mx-auto mb-2 text-black shadow-[0_4px_15px_rgba(243,156,18,0.3)]">
                <UserIcon size={24} />
              </div>
              <div className="text-[14px] font-semibold mb-1">Guest User</div>
              <div className="text-[10px] text-[#888] mb-2">
                Sign in to access all features
              </div>
              <button
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
              className="bg-[var(--theme-color)] text-black border-none px-4 py-1.5 rounded-full font-semibold text-[11px] cursor-pointer transition-transform hover:scale-105">

                Sign In
              </button>
            </div>

            <div className="py-2">
              <MenuItem
              icon={HomeIcon}
              label="Home"
              page="home"
              isActive={activePage === 'home'} />

              <MenuItem
              icon={FilmIcon}
              label="Movies"
              page="movies"
              isActive={activePage === 'movies'} />

              <MenuItem
              icon={TvIcon}
              label="Series"
              page="series"
              isActive={activePage === 'series'} />

              <MenuItem
              icon={VideoIcon}
              label="TV Shows"
              page="tvshows"
              isActive={activePage === 'tvshows'} />

              <MenuItem
              icon={LayersIcon}
              label="Library"
              page="library"
              isActive={activePage === 'library'} />


              <Divider />

              <MenuItem
              icon={ShieldHalfIcon}
              label="Privacy Policy"
              page="privacy"
              isActive={activePage === 'privacy'} />

              <MenuItem
              icon={ScaleIcon}
              label="Disclaimer"
              page="disclaimer"
              isActive={activePage === 'disclaimer'} />

              <MenuItem
              icon={InfoIcon}
              label="About Us"
              page="about"
              isActive={activePage === 'about'} />


              <Divider />

              <MenuItem
              icon={PaletteIcon}
              label="Theme"
              action={() => {
                onClose();
                onOpenTheme();
              }} />

              <MenuItem
              icon={Trash2Icon}
              label="Clear Cache"
              action={() => {
                onClose();
                onOpenConfirm();
              }} />

            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}