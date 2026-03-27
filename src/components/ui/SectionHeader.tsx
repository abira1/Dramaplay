import React from 'react';
interface SectionHeaderProps {
  title: string;
}
export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="px-4 pt-3 pb-2 text-lg font-extrabold flex items-center my-4 mx-auto max-w-[1200px] tracking-wide text-[var(--text-color)]">
      <div className="w-1 h-5 bg-[var(--theme-color)] mr-3 rounded-sm"></div>
      {title}
    </div>);

}