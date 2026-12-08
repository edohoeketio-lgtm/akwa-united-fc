import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, CheckCircle2, Globe, ShoppingBag, Users, Sparkles } from 'lucide-react';
import { AkwaCrest } from '../components/AkwaCrest';

export function ProposalPage() {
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
            className="inline-flex items-center gap-1.5 bg-[#FF6900] px-4 py-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#e05a00] transition-colors"
          >
            <span>LIVE SITE</span>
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
                className="inline-flex items-center gap-2 bg-[#FF6900] border-2 border-[#FF6900] px-6 py-3.5 font-display text-base font-bold uppercase tracking-wider text-white hover:bg-transparent hover:text-[#FF6900] transition-all"
              >
                <span>EXPERIENCE THE NEW WEBSITE</span>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
              <a
                href="#investment"
                className="inline-flex items-center gap-2 border-2 border-white/40 px-6 py-3.5 font-display text-base font-bold uppercase tracking-wider text-white hover:border-white transition-all"
              >
                <span>VIEW DELIVERABLES &amp; PRICING</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Live Interactive Preview Links */}
        <section className="mx-auto max-w-5xl px-5 py-16 border-b border-white/15">
          <div className="mb-8">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
              01 &middot; LIVE INTERACTIVE PROTOTYPE
            </span>
            <h2 className="d3-ty-h3-uppercase text-white mt-2">
              DON&apos;T JUST READ ABOUT IT. TAP THROUGH IT ON YOUR PHONE.
            </h2>
            <p className="mt-2 text-sm text-white/70 max-w-2xl">
              We built four live, mobile-ready pages to show what Akwa United looks like when our digital presence finally matches the standard of the Nest of Champions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Club Homepage',
                desc: 'Editorial hero slider, Nest of Champions showcase, latest news, and video hub.',
                to: '/',
                icon: Globe,
                img: '/images/akwa-home-hero.jpg',
              },
              {
                title: "Men's First Team Squad",
                desc: 'Premier League-grade squad roster ready for our Season Media Day portraits.',
                to: '/teams/men/squad',
                icon: Users,
                img: '/images/akwa-squad-huddle.jpg',
              },
              {
                title: 'Official Online Store',
                desc: 'Interactive kit customizer + NGN, USD, GBP & EUR pricing for diaspora fans.',
                to: '/shop',
                icon: ShoppingBag,
                img: '/images/akwa-home-lookbook.jpg',
              },
              {
                title: '26/27 Match Home Jersey',
                desc: 'Full product experience with free player printing, size chart & cart.',
                to: '/shop/products/home-jersey-26-27',
                icon: Sparkles,
                img: '/images/akwa-away-lookbook.jpg',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group relative overflow-hidden border border-white/15 bg-[#0D0D0D] hover:border-[#FF6900] transition-colors"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-black">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover opacity-75 transition-transform duration-2000 ease-power-4 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#FF6900]">
                        <Icon className="h-4 w-4" />
                        <span className="font-display text-lg font-bold uppercase text-white group-hover:text-[#FF6900] transition-colors">
                          {card.title}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-white/50 group-hover:text-[#FF6900] transition-colors" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-white/70">{card.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. Concept Reel & Before/After Showcase */}
        <section className="mx-auto max-w-5xl px-5 py-16 border-b border-white/15">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
            02 &middot; VISUAL DIRECTION &amp; STORYTELLING
          </span>
          <h2 className="d3-ty-h3-uppercase text-white mt-2">
            PREMIER LEAGUE STANDARDS ARE NOT EXPENSIVE.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-3xl leading-relaxed">
            You do not need a Manchester United or Everton budget to look world-class. Looking elite comes down to having competent, disciplined creatives running a clean visual system every week.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* 45-Sec Concept Reel Card */}
            <div className="relative overflow-hidden border border-white/15 bg-[#0D0D0D] p-6 flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#FF6900]/15 border border-[#FF6900]/40 px-3 py-1 text-xs font-bold uppercase text-[#FF6900] mb-4">
                  <Play className="h-3.5 w-3.5 fill-[#FF6900]" />
                  <span>45-Second Concept Reel</span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  &ldquo;THE PROMISE, REBUILT&rdquo;
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  Short, high-emotion vertical film pairing floodlit Nest of Champions visuals, 2021 NPFL title heritage, and Uyo matchday energy.
                </p>
              </div>
              <p className="mt-6 text-xs uppercase tracking-widest text-white/45">
                Concept edit ready for in-person / WhatsApp screening
              </p>
            </div>

            {/* Before & After Matchday System Card */}
            <div className="relative overflow-hidden border border-white/15 bg-[#0D0D0D] p-6 flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 text-xs font-bold uppercase text-white mb-4">
                  <span>Before &amp; After System</span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  LOCKED MATCHDAY GRAPHICS
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  Clean, sharp Orange/White/Black templates for Starting XI, Goals, Half-Time, Full-Time, and Player Spotlights posted within minutes of every whistle.
                </p>
              </div>
              <p className="mt-6 text-xs uppercase tracking-widest text-white/45">
                Replaces inconsistent flyers with instant club authority
              </p>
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
                title: '1. Complete Website Rebuild & Online Jersey Store',
                value:
                  'Replaces the outdated site with a fast, mobile-first flagship. Opens direct jersey revenue from Akwa Ibom fans in Lagos, Abuja, London, and Houston.',
              },
              {
                title: '2. Official Season Media Day at the Nest of Champions',
                value:
                  'One dedicated shoot day capturing studio-quality player portraits, cutouts, and kit lookbooks to fuel the entire season.',
              },
              {
                title: '3. Disciplined Weekly & Matchday Media Machine',
                value:
                  'Monday photo carousels (players reshare), mid-week training clips & Player Spotlights, Friday match hype, and fast live matchday graphics + short pitchside/tunnel clips.',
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

        {/* 5. Transparent Investment Options */}
        <section id="investment" className="mx-auto max-w-5xl px-5 py-16">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6900]">
            04 &middot; INVESTMENT OPTIONS
          </span>
          <h2 className="d3-ty-h3-uppercase text-white mt-2">
            SIMPLE, TRANSPARENT STRUCTURE
          </h2>

          {/* Phase 1 One-Time */}
          <div className="mt-8 border-2 border-[#FF6900] bg-[#140A04] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FF6900]">
                  PHASE 1 &middot; MONTH 1 ONE-TIME SETUP
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-1">
                  Website Rebuild + Jersey Store + Visual System + Media Day
                </h3>
              </div>
              <p className="font-display text-3xl font-extrabold text-[#FF6900] shrink-0">
                ₦2,500,000
              </p>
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
                  I lead creative direction, maintain the website &amp; jersey store, set the weekly content calendar, and train/supervise the club&apos;s existing media staff.
                </p>
              </div>
              <p className="mt-6 font-display text-3xl font-extrabold text-white">
                ₦1,000,000 <span className="text-sm font-normal text-white/60">/ month</span>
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
              <p className="mt-6 font-display text-3xl font-extrabold text-white">
                ₦2,500,000 <span className="text-sm font-normal text-white/60">/ month</span>
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs text-white/55">
            Note: For key away fixtures, 1 dedicated media shooter travels as part of the club&apos;s official team delegation (zero extra travel billing). One private corporate sponsor or 500 diaspora jerseys pays for this entire project for the year.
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
    </div>
  );
}
