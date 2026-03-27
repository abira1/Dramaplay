import React from 'react';
export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-6 sm:pt-10 px-3 sm:px-4 pb-[calc(80px+env(safe-area-inset-bottom,0px))] text-center mt-auto">
      <div className="font-audiowide text-[22px] sm:text-[28px] text-[var(--theme-color)] mb-3 sm:mb-5 drop-shadow-[0_2px_10px_rgba(243,156,18,0.3)]">
        DRAMA
        <span className="font-sans text-[#aaa] text-[16px] sm:text-[20px] font-medium ml-1">
          play
        </span>
      </div>
      <div className="max-w-[600px] mx-auto text-[#ccc] text-[12px] sm:text-[13px] leading-relaxed bg-[#111] p-3.5 sm:p-5 rounded-lg text-left sm:text-center">
        DramaPlay is your ultimate destination for watching the latest movies,
        dramas, and TV shows from around the world. We bring you a wide
        collection of content including action, romance, thriller, comedy, and
        more — all in one place.
        <br />
        <br />
        Our goal is to provide a smooth and enjoyable streaming experience with
        regularly updated content, high-quality videos, and easy navigation.
        Whether you love Korean dramas, Hollywood movies, or regional content,
        DramaPlay has something for everyone.
        <br />
        <br />
        We are committed to keeping our platform user-friendly and accessible,
        so you can explore, search, and enjoy your favorite content anytime,
        anywhere. Thank you.
      </div>
      <div className="text-[#888] text-[11px] sm:text-[12px] mt-3 sm:mt-5">
        © 2026 DRAMA PLAY. All rights reserved. Developed by AJGM
      </div>
    </footer>);

}