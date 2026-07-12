import { useState } from "react";
import { Sliders, Search, Calendar, Users, DollarSign, Sparkles } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

interface PlanControlPanelProps {
  initialWhere?: string;
  variant?: "horizontal" | "vertical" | "compact";
  onSearchComplete?: () => void;
}

export function PlanControlPanel({
  initialWhere = "",
  variant = "horizontal",
  onSearchComplete,
}: PlanControlPanelProps) {
  const navigate = useNavigate();
  const [what, setWhat] = useState("");
  const [where, setWhere] = useState(initialWhere);
  const [when, setWhen] = useState("");
  const [price, setPrice] = useState("$$");
  const [attendees, setAttendees] = useState("2");

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchComplete) onSearchComplete();

    // Map query parameter options
    const queryParams: Record<string, string> = {
      what,
      where,
      when,
      price,
      attendees,
    };

    // If where matches a country or city, navigate to its URL. Otherwise go to destinations with parameters.
    const cleanWhere = where.trim().toLowerCase();
    if (cleanWhere.includes("thailand")) {
      if (cleanWhere.includes("bangkok")) {
        navigate({ to: "/destinations/asia/thailand/bangkok", search: queryParams });
      } else if (cleanWhere.includes("phuket")) {
        navigate({ to: "/destinations/asia/thailand/phuket", search: queryParams });
      } else if (cleanWhere.includes("chiang mai")) {
        navigate({ to: "/destinations/asia/thailand/chiang-mai", search: queryParams });
      } else {
        navigate({ to: "/destinations/asia/thailand", search: queryParams });
      }
    } else if (cleanWhere.includes("france") || cleanWhere.includes("paris")) {
      navigate({ to: "/destinations/europe/france/paris", search: queryParams });
    } else if (cleanWhere.includes("japan") || cleanWhere.includes("tokyo")) {
      navigate({ to: "/destinations/asia/japan/tokyo", search: queryParams });
    } else {
      navigate({ to: "/destinations", search: queryParams });
    }
  };

  const whatSuggestions = [
    "A space for a photo shoot",
    "Slow food & dinner party",
    "Live electronic dj set",
    "Beachside luxury villa",
    "Slow train rail trip",
    "Temples tour & private guide",
  ];

  const whereSuggestions = [
    "Bangkok, Thailand",
    "Phuket, Thailand",
    "Chiang Mai, Thailand",
    "Paris, France",
    "Tokyo, Japan",
    "Cape Town, South Africa",
  ];

  if (variant === "vertical" || variant === "compact") {
    return (
      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-4 text-ink">
        <div className="space-y-3">
          {/* What field */}
          <div className="relative">
            <label className="label-mono block text-xs text-muted-foreground mb-1">
              What (Intent)
            </label>
            <div className="relative flex items-center">
              <Sparkles className="absolute left-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="e.g. Photo shoot, rooftop mixer..."
                value={what}
                onChange={(e) => setWhat(e.target.value)}
                onFocus={() => setActiveDropdown("what")}
                className="w-full bg-white border-2 border-ink pl-10 pr-4 py-2 font-display text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            {activeDropdown === "what" && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1 bg-white border-2 border-ink shadow-sm max-h-40 overflow-y-auto">
                {whatSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setWhat(s);
                      setActiveDropdown(null);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-sans hover:bg-paper-warm border-b border-ink/10 last:border-0"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Where field */}
          <div className="relative">
            <label className="label-mono block text-xs text-muted-foreground mb-1">
              Where (Location)
            </label>
            <div className="relative flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="e.g. Bangkok, France..."
                value={where}
                onChange={(e) => setWhere(e.target.value)}
                onFocus={() => setActiveDropdown("where")}
                className="w-full bg-white border-2 border-ink pl-10 pr-4 py-2 font-display text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            {activeDropdown === "where" && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1 bg-white border-2 border-ink shadow-sm max-h-40 overflow-y-auto">
                {whereSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setWhere(s);
                      setActiveDropdown(null);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-sans hover:bg-paper-warm border-b border-ink/10 last:border-0"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Grid for when, price, attendees */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-mono block text-xs text-muted-foreground mb-1">When</label>
              <div className="relative flex items-center">
                <Calendar className="absolute left-2.5 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Date or Month"
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                  className="w-full bg-white border-2 border-ink pl-8 pr-2 py-2 font-display text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="label-mono block text-xs text-muted-foreground mb-1">Attendees</label>
              <div className="relative flex items-center">
                <Users className="absolute left-2.5 w-4 h-4 text-muted-foreground" />
                <select
                  value={attendees}
                  onChange={(e) => setAttendees(e.target.value)}
                  className="w-full bg-white border-2 border-ink pl-8 pr-2 py-2 font-display text-sm focus:outline-none appearance-none"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="5">Group (3-5)</option>
                  <option value="10">Group (6-10)</option>
                  <option value="20">Event (20+)</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="label-mono block text-xs text-muted-foreground mb-1">Price Tier</label>
            <div className="flex border-2 border-ink">
              {["$", "$$", "$$$", "$$$$"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrice(p)}
                  className={`flex-1 text-center py-2 text-xs font-mono font-bold transition-colors ${
                    price === p ? "bg-ink text-paper" : "bg-white text-ink hover:bg-paper-warm"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 w-full border-2 border-ink bg-accent text-white hover:bg-accent/90 py-3 font-display font-bold text-center tracking-wide shadow-sm transition-transform active:translate-y-0.5"
        >
          EXECUTE PLAN →
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSearchSubmit}
      className="w-full border-4 border-ink bg-white p-4 md:p-6 shadow-brutal flex flex-col gap-4 text-ink relative"
      onClick={() => {
        if (activeDropdown) setActiveDropdown(null);
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {/* WHAT */}
        <div className="relative border-b-2 md:border-b-0 md:border-r border-ink/20 pb-3 md:pb-0 md:pr-3">
          <span className="label-mono uppercase text-[10px] text-muted-foreground block mb-1">
            01 / WHAT
          </span>
          <div className="relative flex items-center">
            <Sparkles className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
            <input
              type="text"
              placeholder="e.g. photo shoot, dj, villa"
              value={what}
              onChange={(e) => setWhat(e.target.value)}
              onClick={(e) => {
                e.stopPropagation();
                setActiveDropdown("what");
              }}
              className="w-full bg-transparent font-display font-medium text-lg placeholder:text-muted-foreground/50 focus:outline-none"
            />
          </div>
          {activeDropdown === "what" && (
            <div
              className="absolute left-0 right-0 top-full z-50 mt-2 bg-white border-2 border-ink shadow-brutal max-h-48 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-2 bg-paper-warm text-[10px] font-mono border-b border-ink/20 uppercase text-muted-foreground">
                Suggested intents
              </div>
              {whatSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setWhat(s);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-sans hover:bg-ink hover:text-paper border-b border-ink/10 last:border-0"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* WHERE */}
        <div className="relative border-b-2 md:border-b-0 md:border-r border-ink/20 pb-3 md:pb-0 md:px-3">
          <span className="label-mono uppercase text-[10px] text-muted-foreground block mb-1">
            02 / WHERE
          </span>
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
            <input
              type="text"
              placeholder="e.g. Thailand, Paris..."
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              onClick={(e) => {
                e.stopPropagation();
                setActiveDropdown("where");
              }}
              className="w-full bg-transparent font-display font-medium text-lg placeholder:text-muted-foreground/50 focus:outline-none"
            />
          </div>
          {activeDropdown === "where" && (
            <div
              className="absolute left-0 right-0 top-full z-50 mt-2 bg-white border-2 border-ink shadow-brutal max-h-48 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-2 bg-paper-warm text-[10px] font-mono border-b border-ink/20 uppercase text-muted-foreground">
                Browse destinations
              </div>
              {whereSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setWhere(s);
                    setActiveDropdown(null);
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-sans hover:bg-ink hover:text-paper border-b border-ink/10 last:border-0"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* WHEN */}
        <div className="border-b-2 md:border-b-0 md:border-r border-ink/20 pb-3 md:pb-0 md:px-3">
          <span className="label-mono uppercase text-[10px] text-muted-foreground block mb-1">
            03 / WHEN
          </span>
          <div className="relative flex items-center">
            <Calendar className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
            <input
              type="text"
              placeholder="e.g. Any time, April"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className="w-full bg-transparent font-display font-medium text-lg placeholder:text-muted-foreground/50 focus:outline-none"
            />
          </div>
        </div>

        {/* PRICE */}
        <div className="border-b-2 md:border-b-0 md:border-r border-ink/20 pb-3 md:pb-0 md:px-3">
          <span className="label-mono uppercase text-[10px] text-muted-foreground block mb-1">
            04 / PRICE TIER
          </span>
          <div className="flex border-2 border-ink mt-0.5">
            {["$", "$$", "$$$", "$$$$"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrice(p)}
                className={`flex-1 text-center py-1.5 text-xs font-mono font-bold transition-all ${
                  price === p ? "bg-ink text-paper" : "bg-white text-ink hover:bg-paper-warm"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* ATTENDEES */}
        <div className="pb-3 md:pb-0 md:pl-3">
          <span className="label-mono uppercase text-[10px] text-muted-foreground block mb-1">
            05 / ATTENDEES
          </span>
          <div className="relative flex items-center">
            <Users className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
            <select
              value={attendees}
              onChange={(e) => setAttendees(e.target.value)}
              className="w-full bg-transparent font-display font-medium text-lg focus:outline-none appearance-none"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="5">Group (3-5)</option>
              <option value="10">Group (6-10)</option>
              <option value="20">Event (20+)</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-ink text-paper hover:bg-accent hover:text-white py-3.5 px-6 label-mono font-bold tracking-widest text-center border-2 border-ink transition-all shadow-md flex items-center justify-center gap-2"
      >
        <Sliders className="w-4 h-4" />
        EXECUTE SEARCH &amp; INTEGRATE ITINERARY →
      </button>
    </form>
  );
}
