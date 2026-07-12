import { useState } from "react";
import {
  UserCheck,
  Sliders,
  Compass,
  UtensilsCrossed,
  Ticket,
  Plane,
  Sparkles,
  Building2,
  Store,
  X,
  ArrowRight,
  MapPin,
  Calendar,
  DollarSign,
  Music,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PlanControlPanel } from "./PlanControlPanel";

type SidebarTab =
  | "concierge"
  | "plan"
  | "things"
  | "food"
  | "shows"
  | "travel"
  | "party"
  | "spaces"
  | "vendors";

interface TabItem {
  id: SidebarTab;
  label: string;
  sub: string;
  icon: React.ElementType;
}

const TABS: TabItem[] = [
  {
    id: "concierge",
    label: "Concierge",
    sub: "hire a human (planner) to do it for you",
    icon: UserCheck,
  },
  {
    id: "plan",
    label: "Plan",
    sub: "the literal control panel (What/Where/When/Price/Attendees)",
    icon: Sliders,
  },
  {
    id: "things",
    label: "Things to Do",
    sub: "the Eventbrite layer",
    icon: Compass,
  },
  {
    id: "food",
    label: "Food & Drink",
    sub: "the OpenTable layer",
    icon: UtensilsCrossed,
  },
  {
    id: "shows",
    label: "Live Shows",
    sub: "the Ticketmaster layer",
    icon: Ticket,
  },
  {
    id: "travel",
    label: "Travel",
    sub: "the Expedia layer",
    icon: Plane,
  },
  {
    id: "party",
    label: "Party",
    sub: "the intent layer; why you are booking",
    icon: Sparkles,
  },
  {
    id: "spaces",
    label: "Spaces",
    sub: "the PeerSpace layer, by activity",
    icon: Building2,
  },
  {
    id: "vendors",
    label: "Vendors",
    sub: "the raw marketplace beneath all layers",
    icon: Store,
  },
];

export function SidebarControlCenter() {
  const [activeTab, setActiveTab] = useState<SidebarTab | null>(null);

  // Form states for Concierge
  const [conciergeName, setConciergeName] = useState("");
  const [conciergeEmail, setConciergeEmail] = useState("");
  const [conciergeDesc, setConciergeDesc] = useState("");
  const [conciergeSubmitted, setConciergeSubmitted] = useState(false);

  const toggleTab = (tabId: SidebarTab) => {
    if (activeTab === tabId) {
      setActiveTab(null);
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <>
      {/* 1. Left Vertical Icon-Only Rail */}
      <aside className="fixed left-0 top-0 bottom-0 w-16 bg-white border-r-4 border-ink z-50 flex flex-col items-center justify-between py-6 shadow-md hidden sm:flex">
        {/* Top Logo Glyph */}
        <div className="font-display text-2xl font-black text-accent tracking-tighter select-none mb-4">
          P<span className="text-ink">.</span>
        </div>

        {/* 9 Core Icons */}
        <nav className="flex-1 flex flex-col justify-center gap-2.5 w-full px-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => toggleTab(tab.id)}
                title={tab.label}
                aria-label={tab.label}
                className={`relative group w-11 h-11 flex items-center justify-center border-2 transition-all rounded-none mx-auto ${
                  isSelected
                    ? "bg-accent border-ink text-white shadow-sm"
                    : "bg-white border-transparent text-muted-foreground hover:text-ink hover:bg-paper-warm hover:border-ink/20"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />

                {/* Micro Tooltip */}
                <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 hidden group-hover:block bg-ink text-paper text-xs px-2.5 py-1.5 label-mono whitespace-nowrap shadow-md pointer-events-none z-50 border border-ink">
                  <span className="font-bold">{tab.label}</span>
                  <span className="text-paper/60 block text-[10px] mt-0.5">{tab.sub}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom indicator */}
        <div className="text-[10px] font-mono text-muted-foreground/60 tracking-wider rotate-270 uppercase py-2 select-none select-none">
          SYSTEM
        </div>
      </aside>

      {/* 2. Slide-out Panel overlaying left screen next to vertical rail */}
      <AnimatePresence>
        {activeTab && (
          <>
            {/* Dark backing overlay for easy escape */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTab(null)}
              className="fixed inset-0 bg-ink z-40 sm:left-16 cursor-pointer"
            />

            {/* Panel Drawer */}
            <motion.div
              initial={{ x: -440 }}
              animate={{ x: 0 }}
              exit={{ x: -440 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed left-0 sm:left-16 top-0 bottom-0 w-full max-w-sm bg-paper border-r-4 border-ink z-40 shadow-brutal flex flex-col pt-16 sm:pt-4"
            >
              {/* Header with Title and close button */}
              <div className="p-5 border-b-2 border-ink bg-white flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {TABS.find((t) => t.id === activeTab)?.label}
                  </h3>
                  <p className="text-xs text-muted-foreground label-mono mt-0.5">
                    {TABS.find((t) => t.id === activeTab)?.sub}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab(null)}
                  className="p-1.5 hover:bg-paper-warm border-2 border-transparent hover:border-ink"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dynamic Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* 1. CONCIERGE LAYER */}
                {activeTab === "concierge" && (
                  <div className="space-y-4">
                    {conciergeSubmitted ? (
                      <div className="border-2 border-ink p-4 bg-emerald-50 text-emerald-950 space-y-3">
                        <Sparkles className="w-6 h-6 text-emerald-600" />
                        <h4 className="font-display font-bold text-lg">Inquiry Sent to Concierge</h4>
                        <p className="text-xs">
                          An elite human planner has been assigned to your request. We will review
                          your details and email you shortly.
                        </p>
                        <button
                          onClick={() => {
                            setConciergeSubmitted(false);
                            setConciergeDesc("");
                          }}
                          className="text-xs underline hover:text-emerald-700 block"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (conciergeEmail) setConciergeSubmitted(true);
                        }}
                        className="space-y-3 text-sm"
                      >
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Hate clicking and planning yourself? Let an elite, local human planner build,
                          adjust, and book your entire unified itinerary.
                        </p>

                        <div>
                          <label className="label-mono text-xs text-muted-foreground block mb-1">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Alex Carter"
                            value={conciergeName}
                            onChange={(e) => setConciergeName(e.target.value)}
                            className="w-full bg-white border-2 border-ink p-2 text-sm focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="label-mono text-xs text-muted-foreground block mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. alex@example.com"
                            value={conciergeEmail}
                            onChange={(e) => setConciergeEmail(e.target.value)}
                            className="w-full bg-white border-2 border-ink p-2 text-sm focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="label-mono text-xs text-muted-foreground block mb-1">
                            What can we arrange for you?
                          </label>
                          <textarea
                            required
                            rows={4}
                            placeholder="Tell us what you're imagining: e.g. 'Slow 10-day rail trip around Thailand for 4 people, focusing on secret local street food spots, eco-villas, and a private photo shoot.'"
                            value={conciergeDesc}
                            onChange={(e) => setConciergeDesc(e.target.value)}
                            className="w-full bg-white border-2 border-ink p-2 text-sm focus:outline-none resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full border-2 border-ink bg-ink text-paper hover:bg-accent hover:text-white py-2.5 font-display font-semibold transition-colors mt-2"
                        >
                          HIRE A HUMAN PLANNER →
                        </button>
                      </form>
                    )}

                    <div className="border-t-2 border-ink pt-4 space-y-3">
                      <div className="text-xs font-bold uppercase label-mono tracking-wider">
                        Active Human Planners
                      </div>
                      {[
                        { name: "Siriporn K.", loc: "Bangkok", rating: "4.95", active: true },
                        { name: "Yuki S.", loc: "Tokyo", rating: "4.98", active: true },
                        { name: "Sébastien D.", loc: "Paris", rating: "4.91", active: false },
                      ].map((p, i) => (
                        <div key={i} className="flex justify-between items-center bg-white p-3 border border-ink/10 text-xs">
                          <div>
                            <span className="font-bold">{p.name}</span>
                            <span className="text-muted-foreground block text-[10px]">{p.loc}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-accent">★ {p.rating}</span>
                            <span className="text-emerald-600 block text-[9px] font-bold">
                              {p.active ? "● Online now" : "Offline"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. PLAN LAYER */}
                {activeTab === "plan" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Adjust your comprehensive search rules. Every search instantly influences flights,
                      hotels, transfers, and activities across the platform.
                    </p>
                    <PlanControlPanel
                      variant="vertical"
                      onSearchComplete={() => setActiveTab(null)}
                    />
                  </div>
                )}

                {/* 3. THINGS TO DO LAYER */}
                {activeTab === "things" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The unified Eventbrite layer. Curated local workshops, guided tours, active
                      adventures, and wellness sessions.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          title: "Private Bangkok Canal Longtail Boat Tour",
                          cat: "Adventure",
                          price: 45,
                        },
                        {
                          title: "Lanna Cooking Masterclass & Market Sourcing",
                          cat: "Culinary",
                          price: 60,
                        },
                        {
                          title: "Secret Rooftop Architectural Sunset Walk",
                          cat: "Arts & Culture",
                          price: 35,
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 border border-ink hover:border-accent transition-colors flex flex-col justify-between"
                        >
                          <span className="label-mono text-[9px] text-muted-foreground uppercase">
                            {item.cat}
                          </span>
                          <h4 className="font-display font-bold text-sm mt-0.5">{item.title}</h4>
                          <div className="flex items-center justify-between mt-3">
                            <span className="font-mono text-xs font-bold">${item.price}/person</span>
                            <button
                              onClick={() => setActiveTab(null)}
                              className="text-xs label-mono text-accent flex items-center hover:underline"
                            >
                              Add to Plan <ArrowRight className="w-3.5 h-3.5 ml-1" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. FOOD & DRINK LAYER */}
                {activeTab === "food" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The unified OpenTable layer. From legendary Michelin-starred dining rooms to
                      unmarked alleyway cocktail joints.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          name: "Nusara (Michelin)",
                          desc: "Exquisite Royal Thai cuisine overlooking Wat Pho",
                          type: "fine dining",
                        },
                        {
                          name: "Teens of Thailand",
                          desc: "Intimate, legendary gin bar in Chinatown",
                          type: "cocktail bar",
                        },
                        {
                          name: "Jay Fai Kitchen",
                          desc: "The undisputed queen of crab omelets",
                          type: "street food",
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 border border-ink flex flex-col justify-between"
                        >
                          <div className="flex items-baseline justify-between">
                            <h4 className="font-display font-bold text-sm">{item.name}</h4>
                            <span className="label-mono text-[9px] text-accent uppercase">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-ink/5">
                            <span className="text-[10px] text-emerald-600 font-bold">✓ Booking Open</span>
                            <button
                              onClick={() => setActiveTab(null)}
                              className="text-xs label-mono bg-ink text-paper px-2 py-1 hover:bg-accent hover:text-white transition-colors"
                            >
                              Reserve Table
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. LIVE SHOWS LAYER */}
                {activeTab === "shows" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The Ticketmaster layer. Live music gigs, cabaret spectacles, stadium Muay Thai
                      matches, and classical theater.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          title: "Rajadamnern Stadium Championship Fight Night",
                          date: "Every Wed & Thu",
                          type: "Sports",
                        },
                        {
                          title: "Siam Niramit Cultural Spectacle",
                          date: "Daily at 20:00",
                          type: "Theater",
                        },
                        {
                          title: "Live Jazz & Funk at the Bamboo Bar",
                          date: "Every Weekend",
                          type: "Music",
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 border border-ink flex flex-col justify-between"
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="label-mono text-[9px] text-muted-foreground uppercase">
                              {item.type}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-mono">{item.date}</span>
                          </div>
                          <h4 className="font-display font-bold text-sm mt-1">{item.title}</h4>
                          <button
                            onClick={() => setActiveTab(null)}
                            className="mt-3 text-xs label-mono border border-ink py-1 hover:bg-ink hover:text-paper transition-colors text-center w-full"
                          >
                            GET TICKETS
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. TRAVEL LAYER */}
                {activeTab === "travel" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The Expedia layer. Connect planes, trains, transfers, and rentals directly into your
                      master itinerary.
                    </p>

                    <div className="space-y-3 text-sm">
                      <div className="border border-ink bg-white p-3">
                        <span className="label-mono text-[10px] text-muted-foreground block">
                          FLIGHT ENGINE
                        </span>
                        <div className="text-xs font-bold mt-1">Multi-Carrier Route matching</div>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          Calculates optimal combinations of airlines for premium savings.
                        </p>
                      </div>

                      <div className="border border-ink bg-white p-3">
                        <span className="label-mono text-[10px] text-muted-foreground block">
                          RAIL ENGINE
                        </span>
                        <div className="text-xs font-bold mt-1">Slow rail connections</div>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          Cross-border sleepers, high-speed rail, and scenic local cars.
                        </p>
                      </div>

                      <div className="border border-ink bg-white p-3">
                        <span className="label-mono text-[10px] text-muted-foreground block">
                          TRANSFER ENGINE
                        </span>
                        <div className="text-xs font-bold mt-1">Private custom transfers</div>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          Door-to-door airport shuttles, long-distance vans, and driver hire.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. PARTY LAYER */}
                {activeTab === "party" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The intent layer. Not what you are booking, but why. Plan events tailored specifically to
                      your custom occasion.
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { title: "Birthday Bash", desc: "Clubs, tables, custom cake" },
                        { title: "Bachelor Party", desc: "Private villa, dj, transfers" },
                        { title: "Corporate Retreat", desc: "Meeting spaces, catering" },
                        { title: "Photo / Film Shoot", desc: "Bespoke studios, lighting" },
                        { title: "Anniversary Dinner", desc: "Cozy rooms, fine wines" },
                        { title: "Music Afterparty", desc: "Loud sound, bar service" },
                      ].map((item, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setWhat(item.title);
                            setActiveTab("plan");
                          }}
                          className="p-2 border border-ink bg-white hover:bg-ink hover:text-paper transition-all text-left group"
                        >
                          <div className="font-display font-bold text-xs">{item.title}</div>
                          <div className="text-[9px] text-muted-foreground group-hover:text-paper/80 mt-0.5 leading-tight">
                            {item.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8. SPACES LAYER */}
                {activeTab === "spaces" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The PeerSpace layer. Organize bookings by activity (e.g. "a space for a photo shoot"),
                      never by square footage alone.
                    </p>

                    <div className="space-y-3">
                      {[
                        {
                          name: "Chinatown Brutalist Loft",
                          activity: "a space for a photo shoot",
                          rate: 75,
                        },
                        {
                          name: "Secret Garden Glasshouse",
                          activity: "a space for a pop-up dinner",
                          rate: 120,
                        },
                        {
                          name: "Industrial Warehouse Studio",
                          activity: "a space for a music video",
                          rate: 150,
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 border border-ink flex flex-col justify-between"
                        >
                          <span className="label-mono text-[9px] text-accent uppercase font-bold">
                            {item.activity}
                          </span>
                          <h4 className="font-display font-bold text-sm mt-1">{item.name}</h4>
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-ink/5">
                            <span className="font-mono text-xs font-bold">${item.rate}/hour</span>
                            <button
                              onClick={() => {
                                setWhat(item.activity);
                                setWhere(item.name);
                                setActiveTab("plan");
                              }}
                              className="text-xs label-mono text-accent hover:underline flex items-center"
                            >
                              Reserve Space <ArrowRight className="w-3 h-3 ml-1" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 9. VENDORS LAYER */}
                {activeTab === "vendors" && (
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The raw marketplace. Contract verified service providers directly beneath all layers
                      of the platform.
                    </p>

                    <div className="space-y-2">
                      {[
                        { name: "DJ Vinyl & Sound Rig", cat: "Sound & Music", rate: "$$0/hr" },
                        { name: "Chef Somkiat's Catering", cat: "Premium Food", rate: "Custom" },
                        { name: "Premium Mixology & Mobile Bar", cat: "Beverage Service", rate: "$$5/hr" },
                        { name: "Apex Event Security Team", cat: "Logistics & Safety", rate: "$$0/hr" },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 border border-ink/20 hover:border-ink transition-colors flex justify-between items-center text-xs"
                        >
                          <div>
                            <span className="label-mono text-[9px] text-muted-foreground uppercase">
                              {item.cat}
                            </span>
                            <div className="font-bold mt-0.5">{item.name}</div>
                          </div>
                          <button
                            onClick={() => setActiveTab(null)}
                            className="text-[10px] border border-ink px-2 py-1 hover:bg-ink hover:text-paper"
                          >
                            Inquire
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
