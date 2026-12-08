import React from 'react';
import { Link } from 'react-router-dom';
import { AkwaCrest } from './AkwaCrest';

export function ClubFooter() {
  const navLinks = [
    { label: 'FIRST TEAM SQUAD', to: '/teams/men/squad' },
    { label: 'OFFICIAL ONLINE SHOP', to: '/shop' },
    { label: '26/27 HOME JERSEY', to: '/shop/products/home-jersey-26-27' },
    { label: 'THE NEST OF CHAMPIONS', to: '/' },
    { label: 'SPONSORS & PARTNERS', to: '/' },
    { label: 'MEDIA & PRESS', to: '/' },
  ];

  return (
    <footer className="w-full">
      {/* Tier 1: Black 3x2 navigation over faint crest watermark + split border */}
      <div className="relative overflow-hidden bg-black text-white au-split-border-thin">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]">
          <AkwaCrest className="h-[340px] w-[340px] text-white" accent="#FF6900" />
        </div>
        <div className="relative z-10 mx-auto max-w-[900px] px-6 py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 text-center lg:text-left">
            {navLinks.map((item) => (
              <div key={item.label}>
                <Link to={item.to} className="au-footer-link d3-ty-nav text-white">
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tier 2: Centered Crest + Socials */}
      <div className="bg-black py-10 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-6">
          <AkwaCrest className="h-12 w-12 text-white" />
          <div className="flex items-center gap-6 font-display text-sm font-bold uppercase tracking-widest text-white/80">
            <a href="#x" className="hover:text-[#FF6900] transition-colors">X / TWITTER</a>
            <a href="#ig" className="hover:text-[#FF6900] transition-colors">INSTAGRAM</a>
            <a href="#yt" className="hover:text-[#FF6900] transition-colors">YOUTUBE</a>
            <a href="#tt" className="hover:text-[#FF6900] transition-colors">TIKTOK</a>
          </div>
        </div>
      </div>

      {/* Tier 3: White legal bar */}
      <div className="bg-white py-5 text-black border-t border-[#E7E7E7]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 text-xs text-[#6D6D6D] md:flex-row">
          <p>&copy; 2026 AKWA UNITED FOOTBALL CLUB &middot; UYO, AKWA IBOM STATE, NIGERIA</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#contacts" className="hover:text-black">Contacts</a>
            <a href="#cookies" className="hover:text-black">Cookie Policy</a>
            <a href="#privacy" className="hover:text-black">Privacy Policy</a>
            <a href="#newsletter" className="hover:text-black">Newsletter Privacy Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
