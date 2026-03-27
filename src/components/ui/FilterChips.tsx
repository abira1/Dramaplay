import React, { useRef } from 'react';
interface FilterChipsProps {
  options: string[];
  activeOption: string;
  onSelect: (option: string) => void;
  label?: string;
}
export function FilterChips({
  options,
  activeOption,
  onSelect
}: FilterChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={scrollRef}
      className="flex gap-[10px] overflow-x-auto px-[15px] py-[10px] hide-scrollbar w-full"
      style={{
        WebkitOverflowScrolling: 'touch'
      }}>

      {options.map((option) => {
        const isActive = activeOption === option;
        return (
          <span
            key={option}
            onClick={() => onSelect(option)}
            className={`
              px-4 py-2 rounded-[25px] text-xs cursor-pointer whitespace-nowrap transition-all duration-200 border shrink-0 select-none
              ${isActive ? 'bg-[#1f1f1f] text-[var(--theme-color)] font-bold border-[var(--theme-color)]' : 'bg-[#1f1f1f] text-white border-[#333] hover:bg-[#333]'}
            `}>

            {option}
          </span>);

      })}
    </div>);

}