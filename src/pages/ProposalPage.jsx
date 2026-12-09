import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Globe,
  ShoppingBag,
  Users,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { AkwaCrest } from '../components/AkwaCrest';

const BEFORE_POSTS = [
  { src: '/images/proposal/before-1-halftime.jpg', label: 'Current Half-Time Graphic' },
  { src: '/images/proposal/before-2-matchday2.jpg', label: 'Current Matchday Flyer' },
  { src: '/images/proposal/before-3-matchday.jpg', label: 'Current Matchday Promo' },
];

const AFTER_POSTS = [
  { src: '/images/proposal/after-1-matchday-bw.jpg', label: 'Match Day Editorial (B&W)' },
  { src: '/images/proposal/after-2-lineup-cover.jpg', label: 'Line-Up Motion Cover' },
  { src: '/images/proposal/after-3-starting-xi.jpg', label: 'Starting XI Pitch Sheet' },
  { src: '/images/proposal/after-4-fulltime.jpg', label: 'Full-Time Result (1-0)' },
  { src: '/images/proposal/after-5-prematch-stats.jpg', label: 'Pre-Match Statistics' },
  { src: '/images/proposal/after-6-matchday-net.jpg', label: 'Match Day (Sponsor Lockup)' },
  { src: '/images/proposal/after-7-next-match.jpg', label: 'Next Match Fixture Card' },
];

export function ProposalPage() {
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#FF6900] selection:text-white">
      {/* Top Confidential Pitch Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md au-split-border">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <AkwaCrest className="h-9 w-9" />
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-widest text-white leading-none">
                AKWA UNITED FC
              </p>
              <p className="text-[11px] uppercase tracking-wider text-[#FF6900] mt-0.5">
                Executive Proposal &middot; Confidential
              </p>
            </div>
          </div>
          <Link
            to="/"
            className="au-glow-btn inline-flex items-center gap-2 bg-[#FF6900] px-4 py-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#e05a00] transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <span>OPEN LIVE SITE</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main>
        {/* 1. Hero: The Relegation-to-Redemption Story */}
        <section className="relative overflow-hidden border-b border-white/15">
          <div className="absolute inset-0">
            <img
              src="/images/nest-1.jpg"
              alt="Godswill Akpabio International Stadium"
              className="h-full w-full object-cover object-[center_75%] opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 sm:py-24">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FF6900] mb-4">
              PREPARED FOR MR. JOSEPH ENO &middot; CHAIRMAN, AKWA UNITED FC
            </p>
            <h1 className="d3-ty-uber-2 text-white max-w-4xl">
              THE PROMISE, REBUILT: TAKING OUR RIGHTFUL PLACE BACK IN THE NPFL.
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
              Akwa United already has the finest stadium in Nigeria. As we battle our way out of relegation and fight back to the top flight, we have a rare opportunity to turn this comeback into a story that fills the Nest of Champions again, attracts private sponsors, and gets Akwa Ibom fans at home and abroad wearing our colours.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                className="au-glow-btn inline-flex items-center gap-2.5 bg-[#FF6900] border-2 border-[#FF6900] px-6 py-3.5 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-transparent hover:text-[#FF6900] transition-all"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
                <span>TAP TO EXPERIENCE THE NEW WEBSITE</span>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
              <a
                href="#before-after"
                className="inline-flex items-center gap-2 border-2 border-white/40 px-6 py-3.5 font-display text-base font-bold uppercase tracking-wider text-white hover:border-white transition-all"
              >
                <span>SEE BEFORE &amp; AFTER</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Live Interactive Website Prototype */}
        <section className="mx-auto max-w-5xl px-5 py-16 border-b border-white/15">
          <div className="mb-8">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
              01 &middot; LIVE INTERACTIVE PROTOTYPE
            </span>
            <h2 className="d3-ty-h3-uppercase text-white mt-2">
              DON&apos;T JUST READ ABOUT IT. TAP THROUGH IT ON YOUR PHONE.
            </h2>
            <p className="mt-2 text-sm text-white/70 max-w-2xl">
              We built a live, mobile-ready club platform to show what Akwa United looks like when our digital presence finally matches the standard of the Nest of Champions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Club Homepage',
                desc: 'Swipeable hero slider, Nest of Champions showcase, latest news & videos.',
                to: '/',
                icon: Globe,
                img: '/images/akwa-home-hero.jpg',
              },
              {
                title: "Men's Squad & Standings",
                desc: 'Full roster, NNL schedule, interactive standings table & Season 25/26 archive.',
                to: '/teams/men/squad',
                icon: Users,
                img: '/images/akwa-squad-huddle.jpg',
              },
              {
                title: 'Matchday Tickets',
                desc: 'Christmas 2-Match Pack, home fixtures & Nest of Champions sector booking.',
                to: '/tickets',
                icon: Ticket,
                img: '/images/nest-3.jpg',
              },
              {
                title: 'Official Online Store',
                desc: 'Interactive kit customizer + NGN, USD, GBP & EUR pricing for diaspora fans.',
                to: '/shop',
                icon: ShoppingBag,
                img: '/images/akwa-home-lookbook.jpg',
              },
              {
                title: 'Promise Capsule Merch',
                desc: 'Nike/Venezia-grade tees, totes, Uyo bandanas & 40oz orange tumbler.',
                to: '/shop/products/uyo-lifestyle-tee',
                icon: Sparkles,
                img: '/images/akwa-lifestyle-lookbook.jpg',
              },
              {
                title: '40oz Orange Tumbler',
                desc: 'Debossed Nest diamond pattern & monochrome Akwa United crest.',
                to: '/shop/products/promise-orange-tumbler',
                icon: Sparkles,
                img: '/images/akwa-orange-tumbler.jpg',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group relative overflow-hidden border border-[#FF6900]/45 bg-[#0D0D0D] hover:border-[#FF6900] transition-all shadow-[0_0_20px_rgba(255,105,0,0.08)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover opacity-80 transition-transform duration-2000 ease-power-4 group-hover:scale-110"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 bg-black/85 border border-[#FF6900]/70 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-[#FF6900] shadow-[0_0_12px_rgba(255,105,0,0.45)]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6900] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6900]" />
                      </span>
                      <span>TAP TO VIEW</span>
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#FF6900]">
                        <Icon className="h-4 w-4" />
                        <span className="font-display text-lg font-bold uppercase text-white group-hover:text-[#FF6900] transition-colors">
                          {card.title}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#FF6900] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-1.5 text-xs text-white/70">{card.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. BEFORE & AFTER: Visual Transformation Showcase */}
        <section id="before-after" className="mx-auto max-w-5xl px-5 py-16 border-b border-white/15">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
            02 &middot; BEFORE &amp; AFTER MEDIA TRANSFORMATION
          </span>
          <h2 className="d3-ty-h3-uppercase text-white mt-2">
            THE CONTRAST SPEAKS FOR ITSELF.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-3xl leading-relaxed">
            Premier League standards are not expensive. They simply come down to competent, disciplined creatives running a cohesive visual system every week. Tap any graphic below to view full-screen.
          </p>

          {/* BEFORE ROW */}
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="bg-white/10 border border-white/20 px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-white/70">
                BEFORE &middot; CURRENT CLUB OUTPUT
              </span>
              <span className="text-xs text-white/45">Inconsistent flyers &amp; dated layouts</span>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {BEFORE_POSTS.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxImg(item)}
                  className="group relative overflow-hidden border border-white/15 bg-[#111] text-left cursor-pointer"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="h-full w-full object-cover opacity-80 grayscale-[20%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="px-2.5 py-2 text-[10px] sm:text-xs text-white/60 truncate">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* AFTER GALLERY */}
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-3">
              <span className="bg-[#FF6900] px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-white">
                AFTER &middot; THE NEW AKWA UNITED STANDARD
              </span>
              <span className="text-xs text-white/70">Editorial typography, monochrome crests &amp; clean sponsor integration</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
              {AFTER_POSTS.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxImg(item)}
                  className="group relative overflow-hidden border border-white/20 bg-[#0D0D0D] text-left hover:border-[#FF6900] transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="px-3 py-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-white truncate">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* PLAYABLE MOTION REELS */}
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-2">
              <Play className="h-4 w-4 fill-[#FF6900] text-[#FF6900]" />
              <span className="font-display text-sm font-bold uppercase tracking-widest text-[#FF6900]">
                MATCHDAY MOTION REELS (TAP TO PLAY)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="overflow-hidden border border-white/20 bg-[#0D0D0D]">
                <video
                  src="/videos/starting-xi.mp4"
                  poster="/images/proposal/after-3-starting-xi.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[4/5] w-full bg-black object-cover"
                />
                <div className="p-4">
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    Starting XI Motion Reveal
                  </h3>
                  <p className="mt-1 text-xs text-white/65">
                    Animated lineup reveal built for Instagram Reels, TikTok &amp; X on every matchday.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden border border-white/20 bg-[#0D0D0D]">
                <video
                  src="/videos/prematch-stats.mp4"
                  poster="/images/proposal/after-5-prematch-stats.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[4/5] w-full bg-black object-cover"
                />
                <div className="p-4">
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    Pre-Match Statistics Motion Graphic
                  </h3>
                  <p className="mt-1 text-xs text-white/65">
                    Dynamic form &amp; stats breakdown raising pre-match hype and sponsor visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Structured Deliverables & Exact Club Value */}
        <section className="mx-auto max-w-5xl px-5 py-16 border-b border-white/15">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
            03 &middot; DELIVERABLES &amp; COMMERCIAL VALUE
          </span>
          <h2 className="d3-ty-h3-uppercase text-white mt-2">
            WHAT WE DELIVER (AND HOW IT PAYS FOR ITSELF)
          </h2>

          <div className="mt-8 space-y-4">
            {[
              {
                title: '1. Complete Website Rebuild, Tickets Hub & Online Merch Store',
                value:
                  'Replaces the outdated site with a fast, mobile-first flagship. Opens direct jersey & lifestyle merch revenue from Akwa Ibom fans in Uyo, Lagos, Abuja, London, and Houston.',
              },
              {
                title: '2. Official Season Media Day at the Nest of Champions',
                value:
                  'One dedicated shoot day capturing studio-quality player portraits, cutouts, and kit lookbooks to fuel the entire season.',
              },
              {
                title: '3. Disciplined Weekly & Matchday Media Machine',
                value:
                  'Monday photo carousels (players reshare), mid-week training clips & Player Spotlights, Friday match hype, and fast live matchday graphics + motion reels.',
              },
              {
                title: '4. Sponsor Packaging & Monthly Chairman Report',
                value:
                  'Every 30 days, management receives a clean 1-page report of views, follower growth, and store sales to attract private corporate sponsors.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 border border-white/15 bg-[#0D0D0D] p-5"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF6900] mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/70 leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Partnership Models (No Hardcoded Pricing) */}
        <section id="investment" className="mx-auto max-w-5xl px-5 py-16">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
            04 &middot; PARTNERSHIP MODELS
          </span>
          <h2 className="d3-ty-h3-uppercase text-white mt-2">
            FLEXIBLE, SCALABLE ENGAGEMENT STRUCTURE
          </h2>
          <p className="mt-2 text-sm text-white/70 max-w-2xl">
            Every tier is tailored to the club&apos;s exact priorities for the 2026/27 campaign. Commercial terms and final scope will be finalized directly with leadership following review.
          </p>

          {/* Phase 1 One-Time */}
          <div className="mt-8 border-2 border-[#FF6900] bg-[#140A04] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6900]">
                  PHASE 1 &middot; MONTH 1 FOUNDATION SETUP
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-1">
                  Website Rebuild + Merch Store + Visual System + Media Day
                </h3>
              </div>
              <span className="border border-[#FF6900]/50 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-widest text-[#FF6900] shrink-0 self-start sm:self-center">
                ONE-TIME PROJECT SCOPE
              </span>
            </div>
          </div>

          {/* Phase 2 Monthly Options */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-white/20 bg-[#0D0D0D] p-6 flex flex-col justify-between">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-white/60">
                  PHASE 2 &middot; OPTION A
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-1">
                  Creative Direction &amp; Advisory
                </h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  I lead creative direction, maintain the website &amp; merch store, set the weekly content calendar, and train/supervise the club&apos;s existing media staff to hit Premier League standards.
                </p>
              </div>
              <p className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-white/60">
                Monthly Retainer &middot; Quoted Upon Alignment
              </p>
            </div>

            <div className="border border-white/20 bg-[#0D0D0D] p-6 flex flex-col justify-between">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6900]">
                  PHASE 2 &middot; OPTION B (RECOMMENDED)
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-1">
                  Full Turnkey Media Management
                </h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  Our dedicated crew (Creative Director, Web Dev, Designer, and On-Ground Uyo Shooter/Social Ops) handles everything end-to-end. Zero operational headache for management.
                </p>
              </div>
              <p className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-[#FF6900]">
                Monthly Retainer &middot; Quoted Upon Alignment
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs text-white/55">
            Note: For key away fixtures, 1 dedicated media shooter travels as part of the club&apos;s official team delegation. Commercial revenue from private corporate sponsorships and diaspora merch is structured to make the media department self-sustaining.
          </p>

          <div className="mt-10 border-t border-white/15 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold uppercase text-white">
                Maurice Edohoeket &middot; Creative Director
              </p>
              <a
                href="https://edohoeket.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#FF6900] hover:underline"
              >
                https://edohoeket.com
              </a>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-black hover:bg-[#FF6900] hover:text-white transition-colors"
            >
              <span>LAUNCH LIVE PREVIEW</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Tap-to-Zoom Full-Screen Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute right-5 top-5 p-2 text-white hover:text-[#FF6900] cursor-pointer"
            aria-label="Close preview"
          >
            <X className="h-7 w-7" />
          </button>
          <div className="max-h-[90vh] max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.label}
              className="max-h-[82vh] w-auto object-contain mx-auto border border-white/20"
            />
            <p className="mt-3 text-center font-display text-base font-bold uppercase tracking-wider text-white">
              {lightboxImg.label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
