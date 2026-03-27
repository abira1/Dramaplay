import React from 'react';
import { MoonIcon, SunIcon } from 'lucide-react';
import { solidColors, gradientColors } from '../../data/content';
interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLightMode: boolean;
  onToggleLightMode: (light: boolean) => void;
  onChangeColor: (color: string) => void;
}
export function ThemeModal({
  isOpen,
  onClose,
  isLightMode,
  onToggleLightMode,
  onChangeColor
}: ThemeModalProps) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 bg-black/90 flex justify-center items-end sm:items-center z-[7000] p-0 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>

      <div className="bg-[var(--secondary-bg)] w-full sm:max-w-[450px] p-5 sm:p-7 rounded-t-2xl sm:rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] max-h-[85vh] overflow-y-auto">
        <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-6">
          <button
            onClick={() => onToggleLightMode(false)}
            className={`flex-1 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-none text-[13px] sm:text-[15px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95 bg-[#222] text-white ${!isLightMode ? 'ring-2 ring-[var(--theme-color)]' : ''}`}>

            <MoonIcon size={16} /> Dark
          </button>
          <button
            onClick={() => onToggleLightMode(true)}
            className={`flex-1 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-none text-[13px] sm:text-[15px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95 bg-[#eee] text-[#333] ${isLightMode ? 'ring-2 ring-[var(--theme-color)]' : ''}`}>

            <SunIcon size={16} /> Light
          </button>
        </div>

        <div className="text-[14px] sm:text-[16px] font-bold text-white text-center my-3 sm:my-5 uppercase tracking-wide">
          Solid Colors
        </div>
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3 mb-3 sm:mb-4">
          {solidColors.map((color) =>
          <div
            key={color}
            onClick={() => onChangeColor(color)}
            className="aspect-square rounded-lg sm:rounded-xl cursor-pointer transition-transform active:scale-90 shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
            style={{
              background: color
            }} />

          )}
        </div>

        <div className="text-[14px] sm:text-[16px] font-bold text-white text-center my-3 sm:my-5 uppercase tracking-wide">
          Gradient Colors
        </div>
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3 mb-3 sm:mb-4">
          {gradientColors.map((color, i) =>
          <div
            key={i}
            onClick={() => onChangeColor(color)}
            className="aspect-square rounded-lg sm:rounded-xl cursor-pointer transition-transform active:scale-90 shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
            style={{
              background: color
            }} />

          )}
        </div>

        <button
          onClick={onClose}
          className="w-full p-3 sm:p-4 bg-[var(--theme-color)] text-black border-none rounded-xl sm:rounded-2xl text-[14px] sm:text-[16px] font-bold cursor-pointer mt-3 sm:mt-5 transition-opacity active:opacity-80 mb-[env(safe-area-inset-bottom)]">

          CLOSE
        </button>
      </div>
    </div>);

}