import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  QrCode,
  ShieldCheck,
  Zap,
  Users,
  CreditCard,
  WifiOff,
  Calendar,
  MapPin,
  ArrowRight,
  BarChart3,
  Bot,
  Ticket,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { format } from 'date-fns';
import { Event as AppEvent, EventStatus } from '../types';

interface LandingPageProps {
  events: AppEvent[];
  isAuthenticated?: boolean;
  onSignIn: () => void;
  onExplore: () => void;
  onDashboard?: () => void;
  onSelectEvent?: (event: AppEvent) => void;
}

const FEATURES = [
  {
    icon: Bot,
    title: 'AI Studio & Vector Discovery',
    description:
      'Generate event agendas in seconds with Groq & Gemini, and surface personalized events via text-embedding similarity.',
    accent: 'from-orange-500/20 to-amber-500/10 text-orange-400 border-orange-500/20',
  },
  {
    icon: QrCode,
    title: 'Holographic QR Passes',
    description:
      'Downloadable digital tickets with instant camera-based QR scanning for fast, paperless venue check-ins.',
    accent: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    icon: CreditCard,
    title: 'Verified Cashfree Payments',
    description:
      'Seamless paid ticketing with server-verified checkout, usage-limited promo codes, and real-time revenue tracking.',
    accent: 'from-sky-500/20 to-blue-500/10 text-sky-400 border-sky-500/20',
  },
  {
    icon: Users,
    title: 'Teams, Waitlists & Co-Hosts',
    description:
      'Support solo or team registrations with invite codes, custom forms, automated waitlists, and collaborator workflows.',
    accent: 'from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/20',
  },
  {
    icon: WifiOff,
    title: 'Offline-First Resilience',
    description:
      'Built-in IndexedDB caching and deferred sync queues keep tickets and schedules reliable even on weak venue Wi-Fi.',
    accent: 'from-amber-500/20 to-yellow-500/10 text-amber-400 border-amber-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'AES-256-GCM Security',
    description:
      'End-to-end payload encryption, role-based access control, and multi-modal auth via Email, Google, and SMS OTP.',
    accent: 'from-rose-500/20 to-pink-500/10 text-rose-400 border-rose-500/20',
  },
];

const WORKFLOWS = {
  attendees: [
    {
      step: '01',
      title: 'Discover with AI',
      desc: 'Browse upcoming events or let our AI chatbot and vector matcher recommend sessions tailored to your interests.',
    },
    {
      step: '02',
      title: 'Register Solo or as a Team',
      desc: 'Complete custom forms, apply promo codes, and join teams using a single invite code with instant Cashfree checkout.',
    },
    {
      step: '03',
      title: 'Check In with QR Pass',
      desc: 'Access your holographic QR ticket offline anytime and breeze through venue entry with live Socket.io updates.',
    },
  ],
  organizers: [
    {
      step: '01',
      title: 'Launch in Minutes',
      desc: 'Draft compelling descriptions and agendas with AI Content Studio, then invite co-organizers to collaborate.',
    },
    {
      step: '02',
      title: 'Automate Registrations',
      desc: 'Manage capacities, waitlists, promo codes, and team rosters with omnichannel Email, SMS, and Web Push alerts.',
    },
    {
      step: '03',
      title: 'Scan & Analyze Live',
      desc: 'Verify attendees at the door using the built-in QR scanner and monitor revenue and attendance in real time.',
    },
  ],
};

export default function LandingPage({
  events,
  isAuthenticated = false,
  onSignIn,
  onExplore,
  onDashboard,
  onSelectEvent,
}: LandingPageProps) {
  const [activeTrack, setActiveTrack] = useState<'attendees' | 'organizers'>('attendees');

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return events
      .filter((e) => {
        const isApproved = !e.status || e.status === EventStatus.APPROVED;
        const end = e.endDate ? new Date(e.endDate) : new Date(e.date);
        return isApproved && end >= now;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 3);
  }, [events]);

  return (
    <div className="pt-24 sm:pt-28 pb-12 space-y-24 relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-slate-950/80 shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 scale-105"
          style={{ backgroundImage: "url('/amadeus-moga-51lUmJT3g_Y-unsplash.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#020617]/90 to-orange-950/40" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-[110px] pointer-events-none" />

        <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-300 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span>AI-Powered Event Platform · Web &amp; Android</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-outfit text-white tracking-tight leading-[1.08]">
              Where Every Moment Becomes a{' '}
              <span className="bg-gradient-to-r from-orange-400 via-[#ff5c35] to-amber-300 bg-clip-text text-transparent">
                Legacy.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Discover curated hackathons, workshops, and live experiences—or host your own with
              AI-generated agendas, Cashfree ticketing, holographic QR passes, and offline-ready check-ins.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExplore}
                className="px-7 py-3.5 bg-gradient-to-r from-[#ff5c35] to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white rounded-2xl font-bold font-outfit text-sm sm:text-base transition-all shadow-lg shadow-orange-600/25 flex items-center gap-2.5 active:scale-[0.98]"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={isAuthenticated && onDashboard ? onDashboard : onSignIn}
                className="px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-2xl font-bold font-outfit text-sm sm:text-base transition-all backdrop-blur-md active:scale-[0.98]"
              >
                {isAuthenticated ? 'Go to Dashboard' : 'Sign In / Host Event'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                AES-256-GCM Encrypted
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Instant QR Ticketing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Real-Time Socket Updates
              </span>
            </div>
          </motion.div>

          {/* Right-side Holographic Pass & Metrics Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/15 shadow-2xl space-y-5 relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                    <Ticket className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-orange-400 font-bold">
                      Digital Entry Pass
                    </p>
                    <h3 className="text-white font-bold font-outfit text-base">
                      Eventron Live Ecosystem
                    </h3>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                  ACTIVE
                </span>
              </div>

              <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>AI Match Engine</span>
                  <span className="text-orange-400 font-semibold">Gemini + Groq</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Checkout &amp; Promos</span>
                  <span className="text-sky-400 font-semibold">Cashfree Verified</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Venue Connectivity</span>
                  <span className="text-emerald-400 font-semibold">Offline Sync Ready</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 text-center">
                  <p className="text-lg sm:text-xl font-black font-outfit text-white">
                    {upcomingEvents.length > 0 ? `${events.length}+` : '24/7'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {upcomingEvents.length > 0 ? 'Events' : 'Live Sync'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 text-center">
                  <p className="text-lg sm:text-xl font-black font-outfit text-orange-400">QR</p>
                  <p className="text-[11px] text-slate-400">Fast Check-In</p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 text-center">
                  <p className="text-lg sm:text-xl font-black font-outfit text-emerald-400">AI</p>
                  <p className="text-[11px] text-slate-400">Smart Match</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-outfit text-white tracking-tight">
            Built for Modern Organizers &amp; Attendees
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything required to discover, register, monetize, and run high-impact events from one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card rounded-3xl p-7 hover:border-orange-500/30 transition-all group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform ${feature.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-outfit text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events Preview (if available) */}
      {upcomingEvents.length > 0 && (
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                Live on Eventron
              </span>
              <h2 className="text-3xl font-black font-outfit text-white tracking-tight">
                Upcoming Events
              </h2>
            </div>
            <button
              onClick={onExplore}
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors"
            >
              <span>View all events</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                onClick={() => (onSelectEvent ? onSelectEvent(event) : onExplore())}
                className="glass-card rounded-3xl overflow-hidden cursor-pointer hover:border-orange-500/40 transition-all flex flex-col group"
              >
                <div className="h-44 bg-slate-900 relative overflow-hidden">
                  <img
                    src={event.imageUrl || '/rafael-garcin-gimSMlBeik4-unsplash.jpg'}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        '/rafael-garcin-gimSMlBeik4-unsplash.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-950/80 text-white border border-white/15 backdrop-blur-md">
                    {event.isPaid && event.price ? `₹${event.price}` : 'Free'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col space-y-3">
                  <h3 className="text-lg font-bold font-outfit text-white line-clamp-1 group-hover:text-orange-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 flex-1">{event.description}</p>
                  <div className="pt-2 space-y-1.5 text-xs text-slate-300 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{format(new Date(event.date), 'MMM dd, yyyy · h:mm a')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span className="truncate">{event.location || 'Online'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="glass-card rounded-[2rem] p-8 sm:p-12 border border-white/10 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-outfit text-white">
              Seamless From Discovery to Check-In
            </h2>
          </div>

          <div className="inline-flex bg-slate-900/90 p-1.5 rounded-2xl border border-white/10 self-start">
            <button
              onClick={() => setActiveTrack('attendees')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-outfit transition-all ${
                activeTrack === 'attendees'
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Attendees
            </button>
            <button
              onClick={() => setActiveTrack('organizers')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-outfit transition-all ${
                activeTrack === 'organizers'
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Organizers
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOWS[activeTrack].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-slate-900/60 border border-white/10 p-6 space-y-3"
            >
              <span className="text-2xl font-black font-outfit text-orange-500/80">{item.step}</span>
              <h3 className="text-lg font-bold font-outfit text-white">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden rounded-[2rem] border border-orange-500/25 bg-gradient-to-r from-slate-900 via-slate-950 to-orange-950/30 p-8 sm:p-12 text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-400">
          <Layers className="w-4 h-4" />
          <span>Ready to Experience Eventron?</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black font-outfit text-white max-w-2xl mx-auto">
          Launch Your Next Event or Discover What&apos;s Happening Nearby
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Create an account in seconds with Google, Email, or Phone OTP and unlock AI-assisted event management.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button
            onClick={isAuthenticated && onDashboard ? onDashboard : onSignIn}
            className="px-8 py-3.5 bg-[#ff5c35] hover:bg-[#e04d2a] text-white rounded-2xl font-bold font-outfit transition-all shadow-lg shadow-orange-600/25 flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>{isAuthenticated ? 'Open Dashboard' : 'Get Started Free'}</span>
          </button>
          <button
            onClick={onExplore}
            className="px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/15 rounded-2xl font-bold font-outfit transition-all flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4 text-orange-400" />
            <span>Browse Events</span>
          </button>
        </div>
      </section>
    </div>
  );
}
