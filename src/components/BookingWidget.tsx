import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plane,
  Hotel,
  Home,
  Car,
  Train,
  Ship,
  Search,
  Calendar,
  Users,
  MapPin,
  Clock,
  ArrowRightLeft,
  ChevronDown,
  Sparkles,
  Check,
  Star,
  Compass,
  ArrowRight,
  ShieldCheck,
  Percent,
  SlidersHorizontal,
} from "lucide-react";

type BookingType = "flights" | "hotels" | "rentals" | "cars" | "trains" | "cruises";

interface BookingItem {
  id: string;
  airline?: string;
  logo?: string;
  flightNo?: string;
  price: number;
  duration?: string;
  stops?: string;
  depart?: string;
  arrive?: string;
  class?: string;
  tag?: string;
  name?: string;
  location?: string;
  rating?: number;
  reviews?: number;
  image?: string;
  amenities?: string[];
  type?: string;
  beds?: string;
  provider?: string;
  specs?: string[];
  operator?: string;
  trainNo?: string;
  fromTime?: string;
  toTime?: string;
  liner?: string;
  ship?: string;
  itinerary?: string;
  days?: number;
  ports?: string[];
}

interface SearchState {
  from: string;
  to: string;
  departDate: string;
  returnDate: string;
  guests: number;
  cabinClass: string;
  rentalType: string;
  carType: string;
  cruiseDuration: string;
}

export function BookingWidget({ initialTo }: { initialTo?: string }) {
  const [activeTab, setActiveTab] = useState<BookingType>("flights");
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchInputs, setSearchInputs] = useState<SearchState>({
    from: "New York (JFK)",
    to: initialTo || "Paris (CDG)",
    departDate: new Date(Date.now() + 86400000 * 7).toISOString().split("T")[0], // 7 days from now
    returnDate: new Date(Date.now() + 86400000 * 14).toISOString().split("T")[0], // 14 days from now
    guests: 2,
    cabinClass: "Economy",
    rentalType: "Apartment",
    carType: "SUV",
    cruiseDuration: "7 Nights",
  });

  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);

  // Simulated search results
  const [results, setResults] = useState<BookingItem[]>([]);

  // Advanced Google search filters state
  const [showFilters, setShowFilters] = useState(false);
  const [flightFilters, setFlightFilters] = useState({
    stops: "any",
    maxPrice: 1500,
    airline: "any",
    bags: "any",
  });
  const [hotelFilters, setHotelFilters] = useState({
    rating: 0,
    stars: [] as number[],
    maxPrice: 1000,
    amenities: [] as string[],
  });
  const [rentalFilters, setRentalFilters] = useState({
    bedrooms: "any" as number | "any",
    bathrooms: "any" as number | "any",
    maxPrice: 1000,
    amenities: [] as string[],
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setBookingConfirmed(null);

    // Simulate server-side latency for loading state
    setTimeout(() => {
      setSearching(false);
      setHasSearched(true);
      generateResults();
    }, 1200);
  };

  const generateResults = () => {
    const toName = searchInputs.to.split(" (")[0] || searchInputs.to;
    const fromName = searchInputs.from.split(" (")[0] || searchInputs.from;
    const guests = searchInputs.guests;

    if (activeTab === "flights") {
      setResults([
        {
          id: "fl-1",
          airline: "Planviry Airways",
          logo: "✈️",
          flightNo: "PL-402",
          price: 499,
          duration: "7h 45m",
          stops: "Nonstop",
          depart: "08:15 AM",
          arrive: "10:00 PM",
          class: searchInputs.cabinClass,
          tag: "Best Value",
        },
        {
          id: "fl-2",
          airline: "Air France",
          logo: "🇫🇷",
          flightNo: "AF-006",
          price: 640,
          duration: "7h 15m",
          stops: "Nonstop",
          depart: "07:30 PM",
          arrive: "08:45 AM",
          class: searchInputs.cabinClass,
          tag: "Most Popular",
        },
        {
          id: "fl-3",
          airline: "Lufthansa",
          logo: "🇩🇪",
          flightNo: "LH-401",
          price: 520,
          duration: "9h 30m",
          stops: "1 Stop (FRA)",
          depart: "04:10 PM",
          arrive: "07:40 AM",
          class: searchInputs.cabinClass,
          tag: "Cheapest",
        },
        {
          id: "fl-4",
          airline: "Delta Air Lines",
          logo: "🇺🇸",
          flightNo: "DL-264",
          price: 850,
          duration: "7h 35m",
          stops: "Nonstop",
          depart: "05:40 PM",
          arrive: "07:15 AM",
          class: searchInputs.cabinClass,
          tag: "Highly Rated",
        },
        {
          id: "fl-5",
          airline: "United Airlines",
          logo: "🇺🇸",
          flightNo: "UA-915",
          price: 390,
          duration: "10h 15m",
          stops: "1 Stop (ORD)",
          depart: "11:20 AM",
          arrive: "09:35 PM",
          class: searchInputs.cabinClass,
          tag: "Budget Choice",
        },
        {
          id: "fl-6",
          airline: "British Airways",
          logo: "🇬🇧",
          flightNo: "BA-178",
          price: 1150,
          duration: "11h 50m",
          stops: "2+ Stops",
          depart: "09:00 AM",
          arrive: "11:50 PM",
          class: searchInputs.cabinClass,
          tag: "Luxe Route",
        },
      ]);
    } else if (activeTab === "hotels") {
      setResults([
        {
          id: "ht-1",
          name: `The Grand Planviry Palace`,
          location: `${toName} Center`,
          rating: 4.9,
          reviews: 312,
          price: 240,
          image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Free Wi-Fi", "Pool", "Spa", "Fitness Center"],
          tag: "Planviry Curated",
        },
        {
          id: "ht-2",
          name: `Hôtel de L'Élysée`,
          location: `${toName} Historic District`,
          rating: 4.7,
          reviews: 184,
          price: 185,
          image:
            "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Free Wi-Fi", "Breakfast Included", "Bar", "Pet Friendly"],
          tag: "Top Rated",
        },
        {
          id: "ht-3",
          name: `Aura Boutique Stay`,
          location: `${toName} Riverfront`,
          rating: 4.5,
          reviews: 95,
          price: 135,
          image:
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Free Wi-Fi", "Terrace", "Air Conditioning"],
          tag: "Great Value",
        },
        {
          id: "ht-4",
          name: `Ritz-Carlton Luxury Suites`,
          location: `${toName} Golden Triangle`,
          rating: 4.95,
          reviews: 512,
          price: 650,
          image:
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: [
            "Free Wi-Fi",
            "Pool",
            "Spa",
            "Fitness Center",
            "Breakfast Included",
            "Bar",
            "Air Conditioning",
            "Pet Friendly",
            "Free Parking",
          ],
          tag: "Ultra Luxe",
        },
        {
          id: "ht-5",
          name: `Ibis Budget Inn`,
          location: `${toName} Suburbs`,
          rating: 3.8,
          reviews: 240,
          price: 75,
          image:
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Free Wi-Fi", "Air Conditioning", "Free Parking"],
          tag: "Economy",
        },
        {
          id: "ht-6",
          name: `Zen Garden Resort`,
          location: `${toName} Hills`,
          rating: 4.8,
          reviews: 126,
          price: 310,
          image:
            "https://images.unsplash.com/photo-1584132967334-10e02bd35a17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: [
            "Free Wi-Fi",
            "Pool",
            "Spa",
            "Breakfast Included",
            "Air Conditioning",
            "Free Parking",
          ],
          tag: "Wellness Resort",
        },
      ]);
    } else if (activeTab === "rentals") {
      setResults([
        {
          id: "rt-1",
          name: `Haussmannian Flat with Balcony & Views`,
          type: "Entire Apartment",
          beds: "2 bedrooms · 3 beds · 1.5 baths",
          rating: 4.95,
          reviews: 84,
          price: 190,
          image:
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Kitchen", "Free Wi-Fi", "Air Conditioning", "Washer/Dryer"],
          tag: "Guest Favorite",
        },
        {
          id: "rt-2",
          name: `Architect's Light-Filled Loft near Metro`,
          type: "Loft Studio",
          beds: "1 bedroom · 1 bed · 1 bath",
          rating: 4.88,
          reviews: 142,
          price: 145,
          image:
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Kitchen", "Free Wi-Fi"],
          tag: "Superhost",
        },
        {
          id: "rt-3",
          name: `Luxe Villa with Heated Infinity Pool`,
          type: "Luxury Villa",
          beds: "4 bedrooms · 6 beds · 3.5 baths",
          rating: 4.99,
          reviews: 58,
          price: 590,
          image:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: [
            "Kitchen",
            "Free Wi-Fi",
            "Pool",
            "Hot Tub",
            "Air Conditioning",
            "Washer/Dryer",
          ],
          tag: "Elite Estate",
        },
        {
          id: "rt-4",
          name: `Rustic Mountain Cabin with Hot Tub`,
          type: "Log Cabin",
          beds: "3 bedrooms · 4 beds · 2 baths",
          rating: 4.75,
          reviews: 93,
          price: 220,
          image:
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Kitchen", "Hot Tub", "Washer/Dryer"],
          tag: "Nature Escape",
        },
        {
          id: "rt-5",
          name: `Beachfront Cottage with Panoramic Sunset`,
          type: "Beach House",
          beds: "2 bedrooms · 2 beds · 1 bath",
          rating: 4.9,
          reviews: 110,
          price: 340,
          image:
            "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          amenities: ["Kitchen", "Free Wi-Fi", "Beachfront", "Air Conditioning"],
          tag: "Waterfront",
        },
      ]);
    } else if (activeTab === "cars") {
      setResults([
        {
          id: "cr-1",
          name: `Tesla Model Y (or equivalent)`,
          type: "Electric SUV",
          provider: "Hertz EV Elite",
          rating: 4.8,
          price: 75,
          image:
            "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          specs: ["Automatic", "Electric", "Unlimited Miles", "GPS Included"],
        },
        {
          id: "cr-2",
          name: `Volkswagen Golf`,
          type: "Compact Hatchback",
          provider: "Sixt Premium",
          rating: 4.6,
          price: 42,
          image:
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          specs: ["Manual", "Petrol", "250 Miles/day", "Air Conditioning"],
        },
      ]);
    } else if (activeTab === "trains") {
      setResults([
        {
          id: "tr-1",
          operator: "Eurostar High-Speed",
          trainNo: "ES-9024",
          fromTime: "09:20 AM",
          toTime: "11:47 AM",
          duration: "2h 27m",
          class: "Standard Premier",
          price: 89,
          stops: "Direct",
          tag: "Fastest",
        },
        {
          id: "tr-2",
          operator: "SNCF TGV INOUI",
          trainNo: "TGV-8415",
          fromTime: "11:50 AM",
          toTime: "02:35 PM",
          duration: "2h 45m",
          class: "First Class",
          price: 120,
          stops: "Direct",
          tag: "Best Comfort",
        },
      ]);
    } else if (activeTab === "cruises") {
      setResults([
        {
          id: "cs-1",
          liner: "Planviry Ocean Voyages",
          ship: "Planviry Serenity",
          itinerary: "Greek Isles & Mediterranean Wonders",
          days: 7,
          price: 1250,
          image:
            "https://images.unsplash.com/photo-1548574505-5e239809ee19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          ports: ["Athens", "Mykonos", "Santorini", "Ephesus", "Crete"],
          tag: "All-Inclusive",
        },
        {
          id: "cs-2",
          liner: "Royal Clipper",
          ship: "Star Clipper Wind",
          itinerary: "Caribbean Windward Islands Cruise",
          days: 10,
          price: 2100,
          image:
            "https://images.unsplash.com/photo-1500049242364-5f500807cdd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          ports: ["Barbados", "Grenadines", "St. Lucia", "Martinique"],
          tag: "Luxe Sailing",
        },
      ]);
    }
  };

  const handleBookItem = (item: BookingItem) => {
    setBookingConfirmed(item.id);
  };

  const filteredResults = results.filter((item) => {
    if (activeTab === "flights") {
      // price filter
      if (item.price > flightFilters.maxPrice) return false;
      // stops filter
      if (flightFilters.stops !== "any") {
        if (flightFilters.stops === "nonstop" && item.stops !== "Nonstop") return false;
        if (flightFilters.stops === "1stop" && !item.stops?.includes("1 Stop")) return false;
      }
      // airline filter
      if (flightFilters.airline !== "any" && item.airline !== flightFilters.airline) return false;
    } else if (activeTab === "hotels") {
      // price filter
      if (item.price > hotelFilters.maxPrice) return false;
      // rating filter
      if (hotelFilters.rating > 0 && item.rating && item.rating < hotelFilters.rating) return false;
      // amenities filter
      if (hotelFilters.amenities.length > 0) {
        const hasAll = hotelFilters.amenities.every((amenity) => item.amenities?.includes(amenity));
        if (!hasAll) return false;
      }
    } else if (activeTab === "rentals") {
      // price filter
      if (item.price > rentalFilters.maxPrice) return false;
      // bedrooms filter
      if (rentalFilters.bedrooms !== "any") {
        const bedsLower = item.beds?.toLowerCase() || "";
        const expectedStr = `${rentalFilters.bedrooms} bedroom`;
        if (!bedsLower.includes(expectedStr)) return false;
      }
      // bathrooms filter
      if (rentalFilters.bathrooms !== "any") {
        const bedsLower = item.beds?.toLowerCase() || "";
        const expectedStr = `${rentalFilters.bathrooms} bath`;
        const expectedStrPlural = `${rentalFilters.bathrooms} baths`;
        if (!bedsLower.includes(expectedStr) && !bedsLower.includes(expectedStrPlural))
          return false;
      }
      // amenities filter
      if (rentalFilters.amenities.length > 0) {
        const hasAll = rentalFilters.amenities.every((amenity) =>
          item.amenities?.includes(amenity),
        );
        if (!hasAll) return false;
      }
    }
    return true;
  });

  const TABS = [
    { id: "flights", label: "Flights", icon: Plane },
    { id: "hotels", label: "Hotels", icon: Hotel },
    { id: "rentals", label: "Vacation Rentals", icon: Home },
    { id: "cars", label: "Car Rental", icon: Car },
    { id: "trains", label: "Trains & Buses", icon: Train },
    { id: "cruises", label: "Cruises", icon: Ship },
  ];

  return (
    <div className="w-full">
      {/* Search Console Container */}
      <div className="border-4 border-ink bg-paper shadow-brutal p-6 md:p-8 rounded-none">
        <div className="flex items-center gap-2 mb-6 text-accent">
          <Sparkles className="w-5 h-5 fill-accent" />
          <span className="label-mono uppercase tracking-widest text-xs font-bold">
            Planviry Travel Navigator
          </span>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap border-b-2 border-ink gap-1 mb-8 overflow-x-auto pb-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as BookingType);
                  setHasSearched(false);
                  setBookingConfirmed(null);
                }}
                className={`flex items-center gap-2 px-4 py-3 text-sm label-mono transition-all font-semibold select-none border-b-4 relative ${
                  isSelected
                    ? "border-accent text-accent font-bold"
                    : "border-transparent text-muted-foreground hover:text-ink hover:border-ink/40"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isSelected ? "text-accent" : "text-muted-foreground"}`}
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Booking Forms */}
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Field 1: Origin / Location */}
            {activeTab !== "cruises" && (
              <div className="md:col-span-1">
                <label className="block text-xs label-mono uppercase font-bold text-ink mb-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {activeTab === "cars"
                    ? "Pick-up Location"
                    : activeTab === "hotels" || activeTab === "rentals"
                      ? "Destination / City"
                      : "From (Airport / Station)"}
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-3 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.from}
                  onChange={(e) => setSearchInputs({ ...searchInputs, from: e.target.value })}
                  placeholder={
                    activeTab === "hotels" || activeTab === "rentals"
                      ? "e.g. Rome, Italy"
                      : "City or Airport"
                  }
                />
              </div>
            )}

            {/* Field 2: Destination */}
            {activeTab !== "hotels" && activeTab !== "rentals" && (
              <div className={activeTab === "cruises" ? "md:col-span-2" : "md:col-span-1"}>
                <label className="block text-xs label-mono uppercase font-bold text-ink mb-2 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  {activeTab === "cruises"
                    ? "Cruise Region"
                    : activeTab === "cars"
                      ? "Drop-off Location"
                      : "To (Airport / Station)"}
                </label>
                {activeTab === "cruises" ? (
                  <select
                    className="w-full bg-paper-warm border-2 border-ink px-4 py-3.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none appearance-none"
                    value={searchInputs.to}
                    onChange={(e) => setSearchInputs({ ...searchInputs, to: e.target.value })}
                  >
                    <option value="Caribbean">Caribbean Cruises</option>
                    <option value="Mediterranean">Mediterranean Cruises</option>
                    <option value="Alaska">Alaska Glacier Cruises</option>
                    <option value="Greek Isles">Greek Isles Voyage</option>
                    <option value="Northern Europe">Baltic &amp; Fjords</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    required
                    className="w-full bg-paper-warm border-2 border-ink px-4 py-3 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                    value={searchInputs.to}
                    onChange={(e) => setSearchInputs({ ...searchInputs, to: e.target.value })}
                    placeholder="City, Airport or Station"
                  />
                )}
              </div>
            )}

            {/* Field 3: Departure / Start Date */}
            <div>
              <label className="block text-xs label-mono uppercase font-bold text-ink mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {activeTab === "hotels" || activeTab === "rentals"
                  ? "Check-In"
                  : activeTab === "cruises"
                    ? "Departure Month"
                    : "Departure Date"}
              </label>
              {activeTab === "cruises" ? (
                <select
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-3.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.departDate}
                  onChange={(e) => setSearchInputs({ ...searchInputs, departDate: e.target.value })}
                >
                  <option value="2026-08">August 2026</option>
                  <option value="2026-09">September 2026</option>
                  <option value="2026-10">October 2026</option>
                  <option value="2026-12">December 2026</option>
                </select>
              ) : (
                <input
                  type="date"
                  required
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-2.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.departDate}
                  onChange={(e) => setSearchInputs({ ...searchInputs, departDate: e.target.value })}
                />
              )}
            </div>

            {/* Field 4: Return Date or Booking option */}
            <div>
              <label className="block text-xs label-mono uppercase font-bold text-ink mb-2 flex items-center gap-1.5">
                {activeTab === "flights" || activeTab === "cars" ? (
                  <>
                    <Calendar className="w-3.5 h-3.5" />
                    Return Date
                  </>
                ) : activeTab === "hotels" || activeTab === "rentals" ? (
                  <>
                    <Calendar className="w-3.5 h-3.5" />
                    Check-Out
                  </>
                ) : activeTab === "trains" ? (
                  <>
                    <Users className="w-3.5 h-3.5" />
                    Passengers
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5" />
                    Duration
                  </>
                )}
              </label>

              {activeTab === "flights" ||
              activeTab === "cars" ||
              activeTab === "hotels" ||
              activeTab === "rentals" ? (
                <input
                  type="date"
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-2.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.returnDate}
                  onChange={(e) => setSearchInputs({ ...searchInputs, returnDate: e.target.value })}
                />
              ) : activeTab === "trains" ? (
                <select
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-3.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.guests}
                  onChange={(e) =>
                    setSearchInputs({ ...searchInputs, guests: parseInt(e.target.value) })
                  }
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5+ Passengers</option>
                </select>
              ) : (
                <select
                  className="w-full bg-paper-warm border-2 border-ink px-4 py-3.5 font-sans font-medium text-ink focus:outline-none focus:border-accent rounded-none"
                  value={searchInputs.cruiseDuration}
                  onChange={(e) =>
                    setSearchInputs({ ...searchInputs, cruiseDuration: e.target.value })
                  }
                >
                  <option value="3-5 Nights">3-5 Nights</option>
                  <option value="7 Nights">7 Nights</option>
                  <option value="10-14 Nights">10-14 Nights</option>
                  <option value="15+ Nights">15+ Nights Voyage</option>
                </select>
              )}
            </div>
          </div>

          {/* Sub options row (Guests, Class type, car category) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-ink/10">
            <div className="flex flex-wrap gap-6 text-sm">
              {/* Guest Counter */}
              {activeTab !== "trains" && (
                <div className="flex items-center gap-3">
                  <span className="label-mono text-muted-foreground">Guests:</span>
                  <div className="flex items-center border-2 border-ink bg-paper">
                    <button
                      type="button"
                      onClick={() =>
                        setSearchInputs({
                          ...searchInputs,
                          guests: Math.max(1, searchInputs.guests - 1),
                        })
                      }
                      className="px-2.5 py-1 hover:bg-ink hover:text-paper font-bold transition-colors cursor-pointer select-none"
                    >
                      -
                    </button>
                    <span className="px-4 font-bold font-mono">{searchInputs.guests}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSearchInputs({ ...searchInputs, guests: searchInputs.guests + 1 })
                      }
                      className="px-2.5 py-1 hover:bg-ink hover:text-paper font-bold transition-colors cursor-pointer select-none"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Class type for flight / train */}
              {activeTab === "flights" && (
                <div className="flex items-center gap-3">
                  <span className="label-mono text-muted-foreground">Cabin:</span>
                  <select
                    className="bg-paper border-2 border-ink py-1 px-2 label-mono focus:outline-none"
                    value={searchInputs.cabinClass}
                    onChange={(e) =>
                      setSearchInputs({ ...searchInputs, cabinClass: e.target.value })
                    }
                  >
                    <option value="Economy">Economy</option>
                    <option value="Premium Economy">Premium Econ</option>
                    <option value="Business Class">Business</option>
                    <option value="First Class">Planviry Suite</option>
                  </select>
                </div>
              )}

              {/* Vacation rentals Type */}
              {activeTab === "rentals" && (
                <div className="flex items-center gap-3">
                  <span className="label-mono text-muted-foreground">Type:</span>
                  <select
                    className="bg-paper border-2 border-ink py-1 px-2 label-mono focus:outline-none"
                    value={searchInputs.rentalType}
                    onChange={(e) =>
                      setSearchInputs({ ...searchInputs, rentalType: e.target.value })
                    }
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Private Villa</option>
                    <option value="Cabin">Mountain Cabin</option>
                    <option value="Cottage">Historic Cottage</option>
                  </select>
                </div>
              )}

              {/* Vehicle Class */}
              {activeTab === "cars" && (
                <div className="flex items-center gap-3">
                  <span className="label-mono text-muted-foreground">Vehicle:</span>
                  <select
                    className="bg-paper border-2 border-ink py-1 px-2 label-mono focus:outline-none"
                    value={searchInputs.carType}
                    onChange={(e) => setSearchInputs({ ...searchInputs, carType: e.target.value })}
                  >
                    <option value="Economy">Economy Hatch</option>
                    <option value="Sedan">Full-size Sedan</option>
                    <option value="SUV">SUV 4x4</option>
                    <option value="Electric">Electric / Tesla</option>
                    <option value="Convertible">Luxury Convertible</option>
                  </select>
                </div>
              )}
            </div>

            {/* Action Row */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {(activeTab === "flights" || activeTab === "hotels" || activeTab === "rentals") && (
                <button
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`px-4 py-3 border-2 border-ink font-mono text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer select-none ${
                    showFilters ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paper-warm"
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`}
                  />
                </button>
              )}

              <button
                type="submit"
                disabled={searching}
                className="px-8 py-4 bg-accent text-paper font-display text-lg font-bold border-2 border-ink shadow-brutal hover:bg-ink hover:text-paper transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer select-none"
              >
                {searching ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-t-transparent border-paper" />
                    Curating deals...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Search {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Collapsible Google Filters Panel */}
          <AnimatePresence>
            {showFilters &&
              (activeTab === "flights" || activeTab === "hotels" || activeTab === "rentals") && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-ink/20 pt-6 mt-4 space-y-6 overflow-hidden"
                >
                  <div className="flex items-center gap-2 text-ink">
                    <SlidersHorizontal className="w-4 h-4 text-accent" />
                    <span className="font-display font-bold text-lg">
                      Google-Inspired Search Filters
                    </span>
                  </div>

                  {activeTab === "flights" && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 bg-white p-4 border-2 border-ink">
                      {/* Flight filter 1: Stops */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Stops
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={flightFilters.stops}
                          onChange={(e) =>
                            setFlightFilters({ ...flightFilters, stops: e.target.value })
                          }
                        >
                          <option value="any">Any number of stops</option>
                          <option value="nonstop">Nonstop only</option>
                          <option value="1stop">1 stop or fewer</option>
                        </select>
                      </div>

                      {/* Flight filter 2: Airlines */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Airlines
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={flightFilters.airline}
                          onChange={(e) =>
                            setFlightFilters({ ...flightFilters, airline: e.target.value })
                          }
                        >
                          <option value="any">Any airline</option>
                          <option value="Planviry Airways">Planviry Airways</option>
                          <option value="Air France">Air France</option>
                          <option value="Lufthansa">Lufthansa</option>
                          <option value="Delta Air Lines">Delta Air Lines</option>
                          <option value="United Airlines">United Airlines</option>
                        </select>
                      </div>

                      {/* Flight filter 3: Bags */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Bags
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={flightFilters.bags}
                          onChange={(e) =>
                            setFlightFilters({ ...flightFilters, bags: e.target.value })
                          }
                        >
                          <option value="any">Any bags count</option>
                          <option value="carryon">1 Carry-on bag included</option>
                          <option value="checked">Carry-on + Checked bag</option>
                        </select>
                      </div>

                      {/* Flight filter 4: Max Price */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs label-mono uppercase font-bold text-ink">
                            Max Price
                          </label>
                          <span className="text-xs font-mono font-bold text-accent">
                            ${flightFilters.maxPrice}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="200"
                          max="1500"
                          step="50"
                          className="w-full accent-accent cursor-pointer"
                          value={flightFilters.maxPrice}
                          onChange={(e) =>
                            setFlightFilters({
                              ...flightFilters,
                              maxPrice: parseInt(e.target.value),
                            })
                          }
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-1">
                          <span>$200</span>
                          <span>$1,500</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "hotels" && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 bg-white p-4 border-2 border-ink">
                      {/* Hotel filter 1: Guest Rating */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Guest Rating
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={hotelFilters.rating}
                          onChange={(e) =>
                            setHotelFilters({ ...hotelFilters, rating: parseFloat(e.target.value) })
                          }
                        >
                          <option value="0">Any rating</option>
                          <option value="4.0">Good (4.0+)</option>
                          <option value="4.5">Excellent (4.5+)</option>
                          <option value="4.8">Outstanding (4.8+)</option>
                        </select>
                      </div>

                      {/* Hotel filter 2: Hotel Stars */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Hotel Stars
                        </label>
                        <div className="flex gap-1.5">
                          {[3, 4, 5].map((star) => {
                            const isSelected = hotelFilters.stars.includes(star);
                            return (
                              <button
                                key={star}
                                type="button"
                                onClick={() => {
                                  if (isSelected) {
                                    setHotelFilters({
                                      ...hotelFilters,
                                      stars: hotelFilters.stars.filter((s) => s !== star),
                                    });
                                  } else {
                                    setHotelFilters({
                                      ...hotelFilters,
                                      stars: [...hotelFilters.stars, star],
                                    });
                                  }
                                }}
                                className={`flex-1 py-1.5 text-xs font-mono font-bold border-2 border-ink transition-colors ${
                                  isSelected
                                    ? "bg-accent text-paper"
                                    : "bg-paper text-ink hover:bg-paper-warm"
                                }`}
                              >
                                {star}★
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Hotel filter 3: Max Price */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs label-mono uppercase font-bold text-ink">
                            Max Price
                          </label>
                          <span className="text-xs font-mono font-bold text-accent">
                            ${hotelFilters.maxPrice}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="1000"
                          step="25"
                          className="w-full accent-accent cursor-pointer"
                          value={hotelFilters.maxPrice}
                          onChange={(e) =>
                            setHotelFilters({ ...hotelFilters, maxPrice: parseInt(e.target.value) })
                          }
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-1">
                          <span>$50</span>
                          <span>$1,000</span>
                        </div>
                      </div>

                      {/* Hotel filter 4: Amenities */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-1.5">
                          Amenities
                        </label>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                          {["Pool", "Spa", "Free Wi-Fi", "Free Parking"].map((amenity) => {
                            const isChecked = hotelFilters.amenities.includes(amenity);
                            return (
                              <label
                                key={amenity}
                                className="flex items-center gap-1.5 cursor-pointer select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  className="accent-accent"
                                  onChange={() => {
                                    if (isChecked) {
                                      setHotelFilters({
                                        ...hotelFilters,
                                        amenities: hotelFilters.amenities.filter(
                                          (a) => a !== amenity,
                                        ),
                                      });
                                    } else {
                                      setHotelFilters({
                                        ...hotelFilters,
                                        amenities: [...hotelFilters.amenities, amenity],
                                      });
                                    }
                                  }}
                                />
                                <span className="text-[10px] font-mono leading-none">
                                  {amenity}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "rentals" && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 bg-white p-4 border-2 border-ink">
                      {/* Rental filter 1: Bedrooms */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Bedrooms
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={rentalFilters.bedrooms}
                          onChange={(e) => {
                            const val = e.target.value;
                            setRentalFilters({
                              ...rentalFilters,
                              bedrooms: val === "any" ? "any" : parseInt(val),
                            });
                          }}
                        >
                          <option value="any">Any count</option>
                          <option value="1">1 Bedroom</option>
                          <option value="2">2 Bedrooms</option>
                          <option value="3">3+ Bedrooms</option>
                        </select>
                      </div>

                      {/* Rental filter 2: Bathrooms */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-2">
                          Bathrooms
                        </label>
                        <select
                          className="w-full bg-paper border-2 border-ink px-2.5 py-1.5 text-xs label-mono focus:outline-none"
                          value={rentalFilters.bathrooms}
                          onChange={(e) => {
                            const val = e.target.value;
                            setRentalFilters({
                              ...rentalFilters,
                              bathrooms: val === "any" ? "any" : parseInt(val),
                            });
                          }}
                        >
                          <option value="any">Any count</option>
                          <option value="1">1 Bathroom</option>
                          <option value="2">2+ Bathrooms</option>
                        </select>
                      </div>

                      {/* Rental filter 3: Max Price */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs label-mono uppercase font-bold text-ink">
                            Max Price
                          </label>
                          <span className="text-xs font-mono font-bold text-accent">
                            ${rentalFilters.maxPrice}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="1000"
                          step="25"
                          className="w-full accent-accent cursor-pointer"
                          value={rentalFilters.maxPrice}
                          onChange={(e) =>
                            setRentalFilters({
                              ...rentalFilters,
                              maxPrice: parseInt(e.target.value),
                            })
                          }
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-1">
                          <span>$50</span>
                          <span>$1,000</span>
                        </div>
                      </div>

                      {/* Rental filter 4: Amenities */}
                      <div>
                        <label className="block text-xs label-mono uppercase font-bold text-ink mb-1.5">
                          Amenities
                        </label>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                          {["Kitchen", "Pool", "Hot Tub", "Beachfront"].map((amenity) => {
                            const isChecked = rentalFilters.amenities.includes(amenity);
                            return (
                              <label
                                key={amenity}
                                className="flex items-center gap-1.5 cursor-pointer select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  className="accent-accent"
                                  onChange={() => {
                                    if (isChecked) {
                                      setRentalFilters({
                                        ...rentalFilters,
                                        amenities: rentalFilters.amenities.filter(
                                          (a) => a !== amenity,
                                        ),
                                      });
                                    } else {
                                      setRentalFilters({
                                        ...rentalFilters,
                                        amenities: [...rentalFilters.amenities, amenity],
                                      });
                                    }
                                  }}
                                />
                                <span className="text-[10px] font-mono leading-none">
                                  {amenity}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
          </AnimatePresence>
        </form>
      </div>

      {/* Results panel */}
      <AnimatePresence mode="wait">
        {hasSearched && !searching && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-8 space-y-6"
          >
            <div className="flex items-center justify-between border-b-2 border-ink pb-2">
              <h3 className="font-display text-2xl md:text-3xl flex items-center gap-2">
                <span>Available Listings</span>
                <span className="text-sm bg-accent/10 text-accent font-mono py-1 px-2.5 rounded-none font-bold">
                  {filteredResults.length} found
                </span>
              </h3>
              <p className="text-xs label-mono text-muted-foreground hidden sm:block">
                All prices include taxes &amp; Planviry Guarantee
              </p>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredResults.map((item) => {
                const isConfirmed = bookingConfirmed === item.id;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    className={`border-4 border-ink bg-paper p-5 flex flex-col justify-between transition-all rounded-none ${
                      isConfirmed
                        ? "bg-accent/5 ring-2 ring-accent"
                        : "hover:-translate-y-1 hover:shadow-brutal"
                    }`}
                  >
                    <div>
                      {/* Top ribbon */}
                      <div className="flex justify-between items-start gap-2 mb-4">
                        <span className="label-mono text-xs bg-ink text-paper px-2 py-0.5 uppercase tracking-wide">
                          {item.tag || "Premium"}
                        </span>
                        {item.rating && (
                          <div className="flex items-center gap-1 text-accent font-mono font-bold text-sm">
                            <Star className="w-3.5 h-3.5 fill-accent" />
                            {item.rating}
                          </div>
                        )}
                      </div>

                      {/* Title / Name */}
                      <h4 className="font-display text-xl md:text-2xl text-ink leading-snug mb-1">
                        {item.name || item.airline || item.operator || item.liner}
                      </h4>
                      <p className="text-sm text-muted-foreground font-mono mb-4">
                        {item.flightNo ||
                          item.trainNo ||
                          item.type ||
                          item.itinerary ||
                          item.provider}
                      </p>

                      {/* Content details depending on Category */}
                      {activeTab === "flights" && (
                        <div className="space-y-2 border-y border-ink/10 py-3 mb-4 text-sm font-mono">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{searchInputs.from.split(" (")[0]}</span>
                            <span>{searchInputs.to.split(" (")[0]}</span>
                          </div>
                          <div className="flex justify-between items-center gap-4">
                            <span className="font-bold">{item.depart}</span>
                            <div className="flex-1 flex flex-col items-center">
                              <span className="text-[10px] text-muted-foreground">
                                {item.duration}
                              </span>
                              <div className="w-full h-0.5 bg-ink/20 relative">
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ink" />
                              </div>
                              <span className="text-[10px] font-bold text-accent">
                                {item.stops}
                              </span>
                            </div>
                            <span className="font-bold">{item.arrive}</span>
                          </div>
                        </div>
                      )}

                      {activeTab === "trains" && (
                        <div className="space-y-2 border-y border-ink/10 py-3 mb-4 text-sm font-mono">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{searchInputs.from.split(" (")[0]}</span>
                            <span>{searchInputs.to.split(" (")[0]}</span>
                          </div>
                          <div className="flex justify-between items-center gap-4">
                            <span className="font-bold">{item.fromTime}</span>
                            <div className="flex-1 flex flex-col items-center">
                              <span className="text-[10px] text-muted-foreground">
                                {item.duration}
                              </span>
                              <div className="w-full h-0.5 bg-ink/20 relative" />
                              <span className="text-[10px] font-bold text-accent">
                                {item.stops}
                              </span>
                            </div>
                            <span className="font-bold">{item.toTime}</span>
                          </div>
                        </div>
                      )}

                      {activeTab === "hotels" && (
                        <div className="space-y-2 mb-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-32 object-cover border-2 border-ink mb-2 rounded-none"
                            referrerPolicy="no-referrer"
                          />
                          <p className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> {item.location}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {item.amenities.map((a: string) => (
                              <span
                                key={a}
                                className="text-[10px] label-mono border border-ink/20 px-1.5 py-0.5 bg-paper-warm"
                              >
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === "rentals" && (
                        <div className="space-y-2 mb-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-32 object-cover border-2 border-ink mb-2 rounded-none"
                            referrerPolicy="no-referrer"
                          />
                          <p className="text-xs text-muted-foreground font-mono">{item.beds}</p>
                          <p className="text-[11px] text-muted-foreground">
                            Includes secure digital keypad &amp; host support.
                          </p>
                        </div>
                      )}

                      {activeTab === "cars" && (
                        <div className="space-y-2 mb-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-32 object-cover border-2 border-ink mb-2 rounded-none"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-wrap gap-1">
                            {item.specs.map((s: string) => (
                              <span
                                key={s}
                                className="text-[10px] label-mono border border-ink/20 px-1.5 bg-paper-warm"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === "cruises" && (
                        <div className="space-y-2 mb-4">
                          <img
                            src={item.image}
                            alt={item.itinerary}
                            className="w-full h-32 object-cover border-2 border-ink mb-2 rounded-none"
                            referrerPolicy="no-referrer"
                          />
                          <p className="text-xs font-mono font-bold text-accent">Ports of Call:</p>
                          <p className="text-xs text-muted-foreground font-mono line-clamp-1">
                            {item.ports.join(" → ")}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Booking button and price */}
                    <div className="mt-4 pt-4 border-t-2 border-ink flex items-end justify-between">
                      <div>
                        <div className="text-2xl font-display font-bold text-ink">
                          ${item.price}
                          <span className="text-xs font-mono font-normal text-muted-foreground">
                            {activeTab === "hotels" || activeTab === "rentals"
                              ? " / night"
                              : activeTab === "cars"
                                ? " / day"
                                : " total"}
                          </span>
                        </div>
                        {activeTab !== "hotels" &&
                          activeTab !== "rentals" &&
                          activeTab !== "cars" && (
                            <div className="text-[10px] label-mono text-muted-foreground">
                              for {searchInputs.guests} guest{searchInputs.guests > 1 ? "s" : ""}
                            </div>
                          )}
                      </div>

                      {isConfirmed ? (
                        <button
                          disabled
                          className="px-4 py-2 bg-emerald-500 text-white font-mono text-xs font-bold border-2 border-ink flex items-center gap-1"
                        >
                          <Check className="w-4 h-4" /> Booked!
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleBookItem(item)}
                          className="px-4 py-2 bg-accent text-paper font-display text-sm font-bold border-2 border-ink shadow-brutal hover:bg-ink hover:text-paper transition-all flex items-center gap-1 cursor-pointer"
                        >
                          Book Now
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Booking confirmation notification popup modal */}
            {bookingConfirmed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50/90 border-4 border-emerald-500 text-emerald-950 p-6 shadow-brutal flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-500 text-white rounded-none">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold">
                      Booking Confirmed via Planviry!
                    </h4>
                    <p className="text-sm font-mono mt-1 text-emerald-800">
                      Receipt Code:{" "}
                      <span className="font-bold underline">
                        PLNV-{Math.floor(100000 + Math.random() * 900000)}
                      </span>
                      . Your tickets/vouchers have been generated for {searchInputs.guests} guest
                      {searchInputs.guests > 1 ? "s" : ""}.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setBookingConfirmed(null)}
                    className="px-4 py-2 border-2 border-emerald-500 bg-white hover:bg-emerald-100 text-emerald-950 text-sm font-mono font-bold transition-all"
                  >
                    Dismiss
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
