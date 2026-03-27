import React from 'react';
export function PrivacyPage() {
  return (
    <div className="py-5 px-4 pb-20 max-w-[800px] mx-auto min-h-[70vh]">
      <div className="text-[28px] font-extrabold text-[var(--theme-color)] mb-5 text-center">
        Privacy Policy
      </div>
      <div className="bg-[var(--secondary-bg)] p-6 rounded-2xl leading-relaxed text-[var(--card-text)]">
        <p className="mb-4">Last updated: February 26, 2026</p>
        <p className="mb-4">
          We collect information you provide directly to us, such as when you
          create an account, add items to your watchlist, or contact us for
          support.
        </p>
        <p>
          We use cookies and similar technologies to track activity on our
          service.
        </p>
      </div>
    </div>);

}
export function DisclaimerPage() {
  return (
    <div className="py-5 px-4 pb-20 max-w-[800px] mx-auto min-h-[70vh]">
      <div className="text-[28px] font-extrabold text-[var(--theme-color)] mb-5 text-center">
        Disclaimer
      </div>
      <div className="bg-[var(--secondary-bg)] p-6 rounded-2xl leading-relaxed text-[var(--card-text)]">
        <p className="mb-4">
          All video content displayed on this site is embedded from third-party
          sources. We do not host any video content on our servers.
        </p>
        <p>
          This site may contain copyrighted material for entertainment purposes
          only.
        </p>
      </div>
    </div>);

}
export function AboutPage() {
  return (
    <div className="py-5 px-4 pb-20 max-w-[800px] mx-auto min-h-[70vh]">
      <div className="text-[28px] font-extrabold text-[var(--theme-color)] mb-5 text-center">
        About Us
      </div>
      <div className="bg-[var(--secondary-bg)] p-6 rounded-2xl leading-relaxed text-[var(--card-text)]">
        <p className="mb-4">
          DRAMA PLAY is your ultimate destination for streaming the latest and
          greatest dramas from around the world.
        </p>
        <p>Created by a team of passionate drama enthusiasts.</p>
      </div>
    </div>);

}