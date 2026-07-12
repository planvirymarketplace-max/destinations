/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { getCity } from "@/data/destinations";
import { DestinationSearch } from "@/components/DestinationSearch";
import { Breadcrumbs, PageShell } from "@/components/SiteChrome";
import { BookingWidget } from "@/components/BookingWidget";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  DollarSign,
  Clock,
  MapPin,
  Compass,
  Star,
  Flame,
  Map as MapIcon,
  Grid,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  Users,
  Eye,
  Activity,
  Heart,
  TrendingUp,
  SlidersHorizontal,
  PhoneCall,
} from "lucide-react";

export const Route = createFileRoute("/destinations/$continent/$country/$city")({
  loader: ({ params }) => {
    const r = getCity(params.continent, params.country, params.city);
    if (!r) throw notFound();
    return r;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return { meta: [{ title: "Not found — Planviry" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.city.name} Travel Guide | Top attractions, tours & travel packs`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `A city guide to ${loaderData.city.name}, ${loaderData.country.name}.`,
        },
        { property: "og:title", content: title },
        {
          property: "og:url",
          content: `/destinations/${params.continent}/${params.country}/${params.city}`,
        },
      ],
      links: [
        {
          rel: "canonical",
          href: `/destinations/${params.continent}/${params.country}/${params.city}`,
        },
      ],
    };
  },
  notFoundComponent: () => (
    <PageShell bgClass="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl mb-4">City not found</h1>
        <p className="text-muted-foreground">
          The destination you are looking for does not exist in our catalog.
        </p>
      </div>
    </PageShell>
  ),
  errorComponent: () => (
    <PageShell bgClass="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl mb-4">Something went wrong</h1>
        <p className="text-muted-foreground">
          There was an error loading this travel guide. Please try again.
        </p>
      </div>
    </PageShell>
  ),
  component: CityPage,
});

// Mock detail records for popular cities, with dynamic fallback for any other city.
const POPULAR_DESTINATIONS: Record<string, any> = {
  bali: {
    heroImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=80",
    videoMock: true,
    bestTime: "April to October (Dry, sunny season)",
    avgCost: "$$ (Affordable Luxury)",
    flightTime: "16h 45m from Los Angeles (LAX)",
    currency: "Indonesian Rupiah (IDR)",
    rating: "4.9",
    reviewsCount: "1,420",
    startingFlightPrice: "$420",
    startingHotelPrice: "$85",
    startingRentalPrice: "$45",
    overviewBlurb:
      "A tropical canvas of volcanic peaks, terraced emerald rice fields, and mystical sea temples. Bali blends deep spiritual heritage with premium clifftop villas, legendary sunsets, and a welcoming surf community. It is a dream destination that satisfies the soul as much as the eyes.",
    neighborhoods: [
      {
        name: "Ubud",
        description:
          "The emerald cultural heartland of Bali. Surrounded by dense rainforest, terraced valleys, ancient shrines, and organic crop farms.",
        highlight: "Sacred Monkey Forest & artisan crafts",
        image:
          "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: "Maya Ubud Resort & Spa",
            price: "$190",
            rating: "4.9",
            reviews: 215,
            image:
              "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 3 rooms left",
            coordinates: { x: 50, y: 35 },
          },
          {
            name: "Bambu Indah Eco Resort",
            price: "$145",
            rating: "4.8",
            reviews: 92,
            image:
              "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&auto=format&fit=crop&q=80",
            urgency: "2 people booking now",
            coordinates: { x: 48, y: 39 },
          },
        ],
      },
      {
        name: "Seminyak & Canggu",
        description:
          "The lively coastal playground. Renowned for gold-sand beaches, premium beach clubs, legendary sunsets, boutique shopping, and surf bars.",
        highlight: "Beach clubs & luxury wellness centers",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: "The Seminyak Beach Resort",
            price: "$240",
            rating: "4.9",
            reviews: 184,
            image:
              "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 High demand today",
            coordinates: { x: 25, y: 65 },
          },
          {
            name: "Como Uma Canggu",
            price: "$180",
            rating: "4.7",
            reviews: 110,
            image:
              "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&auto=format&fit=crop&q=80",
            urgency: "Free upgrade option",
            coordinates: { x: 20, y: 55 },
          },
        ],
      },
      {
        name: "Uluwatu",
        description:
          "Breathtaking rugged limestone cliffs at the island's southern tip. Home to dramatic clifftop temples, empty private coves, and world-class surf breaks.",
        highlight: "Kecak Fire Dance & clifftop bars",
        image:
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: "Alila Villas Uluwatu",
            price: "$450",
            rating: "5.0",
            reviews: 92,
            image:
              "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 Only 1 villa left!",
            coordinates: { x: 35, y: 85 },
          },
          {
            name: "Six Senses Uluwatu",
            price: "$390",
            rating: "4.9",
            reviews: 76,
            image:
              "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&auto=format&fit=crop&q=80",
            urgency: "5 people viewing",
            coordinates: { x: 42, y: 90 },
          },
        ],
      },
    ],
    thingsToDo: [
      {
        title: "Ubud Monkey Forest Guided Walk",
        category: "Culture",
        price: "$15",
        rating: "4.8",
        reviews: 340,
        image:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80",
        desc: "Wander through deep sacred mossy forests hosting hundreds of playful, revered macaques.",
        urgency: "🔥 Selling out fast",
        viewers: 12,
      },
      {
        title: "Uluwatu Clifftop Surf Session",
        category: "Adventure",
        price: "$45",
        rating: "4.9",
        reviews: 198,
        image:
          "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80",
        desc: "Catch world-famous Indian Ocean breaks alongside verified expert local guides.",
        urgency: "Only 2 slots left",
        viewers: 7,
      },
      {
        title: "Mt Batur Sunrise Volcano Trek",
        category: "Adventure",
        price: "$55",
        rating: "5.0",
        reviews: 520,
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
        desc: "A guided pre-dawn hike up an active volcano to enjoy a steaming breakfast above the clouds.",
        urgency: "🔥 Top rated",
        viewers: 24,
      },
      {
        title: "Balinese Farm-to-Table Class",
        category: "Food & Drink",
        price: "$35",
        rating: "4.9",
        reviews: 256,
        image:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
        desc: "Harvest fresh organic local herbs and prepare six authentic heritage recipes on a family estate.",
        urgency: "Recommended by experts",
        viewers: 15,
      },
      {
        title: "Tirta Empul Purification Ritual",
        category: "Culture",
        price: "$20",
        rating: "4.9",
        reviews: 310,
        image:
          "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&auto=format&fit=crop&q=80",
        desc: "Experience a sacred temple cleansing ritual in holy mountain spring-fed pools.",
        urgency: "Quiet morning slot",
        viewers: 4,
      },
      {
        title: "Private Sound Healing in Ubud",
        category: "Relaxation",
        price: "$65",
        rating: "4.8",
        reviews: 88,
        image:
          "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80",
        desc: "Realign inside a hand-built bamboo pyramid with Tibetan singing bowls and deep gongs.",
        urgency: "Only 3 sessions left",
        viewers: 5,
      },
    ],
    itineraries: [
      {
        title: "3 Days in Bali",
        duration: "3 Days",
        days: [
          {
            day: 1,
            title: "Ubud Culture & Forest Sanctuaries",
            description: "Explore the ancient heritage temples of central Bali.",
            activities: [
              {
                time: "09:00 AM",
                title: "Sacred Monkey Forest",
                desc: "Walk through towering banyan trees and historic shrines.",
              },
              {
                time: "01:00 PM",
                title: "Traditional Balinese Lunch",
                desc: "Savor smoked duck and local organic dishes overlooking the valley.",
              },
              {
                time: "04:00 PM",
                title: "Tegalalang Rice Terraces",
                desc: "Stroll along beautiful green agricultural walls.",
              },
            ],
          },
          {
            day: 2,
            title: "Coastline, Beach Clubs & Temple Cliffs",
            description: "Move south to the coast for world-class waves and epic views.",
            activities: [
              {
                time: "10:00 AM",
                title: "Seminyak Beach Surf",
                desc: "Relax on golden sands or take a starter surf lesson.",
              },
              {
                time: "03:00 PM",
                title: "Uluwatu Temple Visit",
                desc: "Explore the clifftop temple perched 70 meters above roaring surf.",
              },
              {
                time: "06:00 PM",
                title: "Sunset Kecak Dance",
                desc: "Watch the legendary fire-and-chant performance during dusk.",
              },
            ],
          },
          {
            day: 3,
            title: "Sunrise Peaks & Spa Purification",
            description: "An early start for a lifetime memory before departure.",
            activities: [
              {
                time: "03:30 AM",
                title: "Mt Batur Dawn Hike",
                desc: "Summit the active volcano in time to watch the sun rise over Lombok.",
              },
              {
                time: "11:00 AM",
                title: "Hot Springs & Massage",
                desc: "Soak in volcanic hot springs and enjoy a luxury floral deep massage.",
              },
            ],
          },
        ],
      },
      {
        title: "7 Days Signature Explorer",
        duration: "7 Days",
        days: [
          {
            day: 1,
            title: "Arrival & Coastal Acclimatization",
            description: "Land in Denpasar, transfer to your luxury Seminyak beachfront suite.",
            activities: [
              {
                time: "02:00 PM",
                title: "Private Lounge Transfer",
                desc: "Airport pickup with chilled towels and refreshing fresh young coconuts.",
              },
              {
                time: "05:30 PM",
                title: "Beach Club Welcome Drinks",
                desc: "Sunset cocktails at Potato Head Beach Club.",
              },
            ],
          },
          {
            day: 2,
            title: "Ubud Hidden Waterfalls & Ancient Temples",
            description:
              "Venture deep into the highlands to seek refreshing pools and sacred springs.",
            activities: [
              {
                time: "08:30 AM",
                title: "Tegenungan Waterfall",
                desc: "Beat the crowds to swim under the high forest torrents.",
              },
              {
                time: "11:30 AM",
                title: "Tirta Empul Cleansing",
                desc: "Participate in a traditional purification ritual led by a temple guardian.",
              },
            ],
          },
          {
            day: 3,
            title: "Mt Batur Volcano & Crater Lake Ride",
            description: "A spectacular trek to the heights of the volcanic caldera.",
            activities: [
              {
                time: "04:00 AM",
                title: "Caldera Sunrise Ride",
                desc: "Trek or take a custom 4x4 jeep to watch dawn illuminate Lake Batur.",
              },
              {
                time: "02:00 PM",
                title: "Coffee Plantation Tasting",
                desc: "Sip local single-origin coffee on an organic estate.",
              },
            ],
          },
          {
            day: 4,
            title: "Artisans & Wellness Retreat Day",
            description: "Unwind your body and support heritage craftsmanship.",
            activities: [
              {
                time: "10:00 AM",
                title: "Woodcarving Workshop",
                desc: "Carve your own keepsake guided by a multi-generational master artisan.",
              },
              {
                time: "03:00 PM",
                title: "Sound Bath Healing",
                desc: "Lay back for cosmic acoustic vibrational healing in Ubud.",
              },
            ],
          },
          {
            day: 5,
            title: "Nusa Penida Marine Sanctuary Cruise",
            description: "Sail out to seek giant manta rays and legendary rugged white beaches.",
            activities: [
              {
                time: "07:30 AM",
                title: "Speedboat Departure",
                desc: "Depart Sanur for Nusa Penida on a private charter.",
              },
              {
                time: "10:00 AM",
                title: "Manta Point Snorkeling",
                desc: "Swim directly alongside gentle, giant reef mantas in blue water.",
              },
            ],
          },
          {
            day: 6,
            title: "Cliffs, Caves & Seafood Feast",
            description: "Discover Uluwatu's breathtaking clifftops and cozy beaches.",
            activities: [
              {
                time: "01:00 PM",
                title: "Padang Padang Beach",
                desc: "Relax in a beautiful hidden cove enclosed by limestone boulders.",
              },
              {
                time: "06:30 PM",
                title: "Jimbaran Candlelit Seafood",
                desc: "Feast on freshly grilled prawns and red snapper directly on the sand.",
              },
            ],
          },
          {
            day: 7,
            title: "Spiritual Farewell & Departure",
            description: "Wrap up your tropical escape.",
            activities: [
              {
                time: "09:00 AM",
                title: "Final Yoga Flow",
                desc: "Morning meditation looking out onto Bali's rice terraces.",
              },
              {
                time: "01:00 PM",
                title: "Luxury Transfer to Airport",
                desc: "Door-to-door transfer in a premium air-conditioned vehicle.",
              },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        user: "Clara Jenkins",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        rating: 5,
        date: "June 2026",
        comment:
          "We booked the Alila Uluwatu resort and the private sunrise volcano hike through Planviry. Everything was incredibly organized. The upfront pricing is real—there wasn't a single hidden resort fee.",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&auto=format&fit=crop&q=80",
      },
      {
        user: "Aiden Mercer",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
        rating: 5,
        date: "May 2026",
        comment:
          "The 7-Day itinerary gave us the perfect mix of active adventure and luxury beach clubs. Having the Planviry agent available via 24/7 WhatsApp made traveling so stress-free.",
        image:
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=300&auto=format&fit=crop&q=80",
      },
    ],
    related: ["Tokyo", "Bangkok", "Singapore"],
  },
};

// Generates dynamic, realistic metadata for cities not explicitly in the static list.
function generateCityData(cityName: string, countryName: string, continentName: string) {
  const code = cityName.toLowerCase().replace(/[^a-z0-9]/g, "");
  const randPrice = (min: number, max: number) => Math.floor(Math.random() * (max - min) + min);

  const keyDetails: Record<string, string[]> = {
    europe: [
      "May to September (Warm weather & festivals)",
      "€€ (Moderate)",
      "7-9 hours from East Coast US",
      "Euro (EUR)",
    ],
    asia: [
      "November to February (Cool, pleasant breeze)",
      "$ (Great Value)",
      "12-15 hours from US West Coast",
      "Local Currency",
    ],
    africa: [
      "September to November (Great wildlife viewing)",
      "$$ (Fair Prices)",
      "14-16 hours from New York",
      "Local Currency",
    ],
    "north-america": [
      "June to August (Peak Summer)",
      "$$$ (Premium)",
      "Domestic flights",
      "US Dollar / local",
    ],
    "south-america": [
      "September to November (Spring blossoms)",
      "$ (Budget Friendly)",
      "8-10 hours from Miami",
      "Local Currency",
    ],
    "australia-and-pacific": [
      "December to February (Sunny southern summer)",
      "$$$ (Premium)",
      "14-16 hours from LAX",
      "Local Dollar",
    ],
  };

  const continentKey = continentName.toLowerCase().replace(/[^a-z0-9]/g, "-");
  const facts = keyDetails[continentKey] || [
    "April to October",
    "$$ (Moderate)",
    "Varies",
    "Local currency",
  ];

  return {
    heroImage: `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80`,
    videoMock: false,
    bestTime: facts[0],
    avgCost: facts[1],
    flightTime: facts[2],
    currency: facts[3],
    rating: (Math.random() * 0.4 + 4.6).toFixed(1),
    reviewsCount: randPrice(150, 950).toString(),
    startingFlightPrice: `$${randPrice(350, 950)}`,
    startingHotelPrice: `$${randPrice(80, 290)}`,
    startingRentalPrice: `$${randPrice(35, 95)}`,
    overviewBlurb: `A marvelous gateway to the treasures of ${countryName}. From its gorgeous, historic city streets and legendary localized cuisine to its premium neighborhood stays, ${cityName} is a top selection for travelers looking to enrich their soul. Explore the scenic paths, local cafes, and legendary monuments that put ${cityName} on the global travel map.`,
    neighborhoods: [
      {
        name: "Historic Old Town",
        description:
          "The core historical heartbeat. Stroll down narrow cobblestone alleys, ancient structural squares, and centuries-old architectural landmarks.",
        highlight: "Heritage museums, boutique cafes, monuments",
        image:
          "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: `The Grande Heritage ${cityName}`,
            price: `$${randPrice(150, 280)}`,
            rating: "4.9",
            reviews: randPrice(80, 240),
            image:
              "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 Selling out!",
            coordinates: { x: 30, y: 40 },
          },
          {
            name: `Old Town Classic Inn`,
            price: `$${randPrice(90, 160)}`,
            rating: "4.7",
            reviews: randPrice(50, 190),
            image:
              "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&auto=format&fit=crop&q=80",
            urgency: "Only 2 rooms left",
            coordinates: { x: 35, y: 45 },
          },
        ],
      },
      {
        name: "Modern Arts District",
        description:
          "The creative capital of the region. Boasting active art galleries, rooftop lounges, local designer retail boutiques, and gourmet gastropubs.",
        highlight: "Local designer boutiques & active nightlife",
        image:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: `The Vibe Design Hotel`,
            price: `$${randPrice(130, 220)}`,
            rating: "4.8",
            reviews: randPrice(60, 140),
            image:
              "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 Highly recommended",
            coordinates: { x: 65, y: 30 },
          },
          {
            name: `Urban Lofts & Suites`,
            price: `$${randPrice(110, 180)}`,
            rating: "4.6",
            reviews: randPrice(40, 110),
            image:
              "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&auto=format&fit=crop&q=80",
            urgency: "5 people viewing",
            coordinates: { x: 70, y: 35 },
          },
        ],
      },
      {
        name: "Riverfront Promenade",
        description:
          "Serene waterside views combined with walking paths, scenic parks, open-air seafood terraces, and premium luxury towers.",
        highlight: "Sunset boat cruises & terrace dining",
        image:
          "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&auto=format&fit=crop&q=80",
        hotels: [
          {
            name: `The Waterfront Grand`,
            price: `$${randPrice(200, 450)}`,
            rating: "5.0",
            reviews: randPrice(30, 90),
            image:
              "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop&q=80",
            urgency: "🔥 Only 1 room left!",
            coordinates: { x: 50, y: 75 },
          },
        ],
      },
    ],
    thingsToDo: [
      {
        title: `Ultimate ${cityName} Walking Discovery`,
        category: "Culture",
        price: `$${randPrice(15, 35)}`,
        rating: "4.9",
        reviews: randPrice(100, 450),
        image:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
        desc: "A guided walking tour tracking the ancient history, tales, and gorgeous monuments of this city.",
        urgency: "🔥 Best Seller",
        viewers: 18,
      },
      {
        title: `Local Culinary & Tasting Crawl`,
        category: "Food & Drink",
        price: `$${randPrice(30, 60)}`,
        rating: "4.8",
        reviews: randPrice(80, 290),
        image:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
        desc: "Savor five regional heritage dishes and local sweet delights with an experienced local guide.",
        urgency: "Selling fast",
        viewers: 14,
      },
      {
        title: `Scenic Helicopter & Skyline Overlook`,
        category: "Adventure",
        price: `$${randPrice(110, 220)}`,
        rating: "5.0",
        reviews: randPrice(30, 110),
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
        desc: "Soar above the iconic landmarks and skyline for absolute breathtaking landscape photos.",
        urgency: "Only 3 slots left",
        viewers: 6,
      },
      {
        title: `Sunset Sailing & Champagne Cruise`,
        category: "Relaxation",
        price: `$${randPrice(45, 95)}`,
        rating: "4.8",
        reviews: randPrice(50, 150),
        image:
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80",
        desc: "Unwind on a luxury catamaran with premium champagne as the orange sunset glows over the horizon.",
        urgency: "🔥 Recommended",
        viewers: 9,
      },
    ],
    itineraries: [
      {
        title: `3 Days in ${cityName}`,
        duration: "3 Days",
        days: [
          {
            day: 1,
            title: "Historical Landmarks & Heritage Walks",
            description: "Step into the deep cultural heritage of the city's old district.",
            activities: [
              {
                time: "09:30 AM",
                title: "Historic Old Town Walk",
                desc: "Marvel at ancient structural arches, palaces, and scenic towers.",
              },
              {
                time: "01:00 PM",
                title: "Traditional Tavern Lunch",
                desc: "Enjoy organic localized dishes cooked inside heritage stone kitchens.",
              },
              {
                time: "04:30 PM",
                title: "Local Arts Center Tour",
                desc: "Browse exquisite craft galleries and live handmade pottery workshops.",
              },
            ],
          },
          {
            day: 2,
            title: "Waterside Promenades & High-Altitude Sunrise",
            description: "Explore the modern skyline and enjoy refreshing riverside views.",
            activities: [
              {
                time: "10:00 AM",
                title: "Riverside Boardwalk Cycle",
                desc: "Bicycle down dedicated scenic river lanes lined with willow trees.",
              },
              {
                time: "05:00 PM",
                title: "Skytower Skyline Sunset",
                desc: "Climb up the peak observation deck for a 360° panoramic city look.",
              },
            ],
          },
          {
            day: 3,
            title: "Gastronomy & Local Souvenir Shopping",
            description: "A delightful dive into the city's outstanding food and artisan markets.",
            activities: [
              {
                time: "10:30 AM",
                title: "Artisanal Spice & Herb Market",
                desc: "Bargain with local spice dealers and sample home-made cheeses.",
              },
              {
                time: "02:00 PM",
                title: "Farewell Tasting Lunch",
                desc: "Savor a five-course local tasting menu in a quiet terrace garden.",
              },
            ],
          },
        ],
      },
      {
        title: `7 Days Complete ${cityName} Explorer`,
        duration: "7 Days",
        days: [
          {
            day: 1,
            title: "Warm Welcome & Hotel Arrival",
            description:
              "Check into your selected suite and stroll around the surrounding streets.",
            activities: [
              {
                time: "03:00 PM",
                title: "Airport Premium Welcome",
                desc: "Direct shuttle pick-up with custom maps and chilled bottled mineral waters.",
              },
              {
                time: "06:30 PM",
                title: "Starlight Terrace Dinner",
                desc: "Watch the streetlights glow with a quiet introductory terrace feast.",
              },
            ],
          },
          {
            day: 2,
            title: "Royal Palaces & Historic Underpass",
            description: "A deep historic search of royal landmarks and monuments.",
            activities: [
              {
                time: "09:00 AM",
                title: "Royal Palace Grounds Tour",
                desc: "Marvel at gold-leaf decorative halls and majestic central gardens.",
              },
              {
                time: "02:00 PM",
                title: "Heritage Vault Underground",
                desc: "Walk down secret medieval underground routes beneath the city center.",
              },
            ],
          },
          {
            day: 3,
            title: "Gourmet Culinary Cooking Class",
            description: "Become a master of regional cuisine.",
            activities: [
              {
                time: "10:00 AM",
                title: "Organic Market Sourcing",
                desc: "Pick fresh ingredients alongside a certified culinary chef.",
              },
              {
                time: "01:00 PM",
                title: "Interactive Heritage Cooking",
                desc: "Prepare 4 signature savory delicacies from scratch on a rustic stove.",
              },
            ],
          },
          {
            day: 4,
            title: "Scenic Countryside Day Escape",
            description:
              "Venture outside the metropolitan limits into pristine green forests and peaks.",
            activities: [
              {
                time: "08:00 AM",
                title: "Highland Forest Shuttle",
                desc: "Scenic highway drive to local ancient castle ruins and scenic peaks.",
              },
              {
                time: "01:30 PM",
                title: "Riverside Picnic",
                desc: "Dine on grilled lake fish and wild mushrooms directly by a waterfall.",
              },
            ],
          },
          {
            day: 5,
            title: "Modern Galleries & Artisanal Coffee Labs",
            description: "Uncover the creative pulse of this city.",
            activities: [
              {
                time: "11:00 AM",
                title: "Contemporary Masterworks Exhibition",
                desc: "Explore local canvas paintings and modern kinetic art structures.",
              },
              {
                time: "03:30 PM",
                title: "Specialty Espresso Pairing",
                desc: "Sample rare local coffee beans in an industrial-styled roasting laboratory.",
              },
            ],
          },
          {
            day: 6,
            title: "Waterside Luxury Catamaran Sunset",
            description: "A luxury cruise to celebrate your final full day in style.",
            activities: [
              {
                time: "04:30 PM",
                title: "VIP Catamaran Boarding",
                desc: "Step onto a private luxury yacht charter with open bar appetizers.",
              },
              {
                time: "06:00 PM",
                title: "Golden Hour Ocean View",
                desc: "Take majestic sunset photos as deep orange gradients coat the skyline.",
              },
            ],
          },
          {
            day: 7,
            title: "Final Purchases & Fond Farewells",
            description: "Wrap up your unforgettable journey with Planviry.",
            activities: [
              {
                time: "10:00 AM",
                title: "Local Curio Shopping",
                desc: "Purchase premium artisan keepsakes, oils, or embroidered crafts.",
              },
              {
                time: "02:00 PM",
                title: "First-Class Airport Transport",
                desc: "Direct shuttle back to airport terminals with priority airline check-in.",
              },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        user: "Emma Robertson",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        rating: 5,
        date: "June 2026",
        comment: `Our family booking in ${cityName} was flawless. The local walking guide was incredibly knowledgeable and recommended amazing local taverns we never would have discovered alone.`,
        image:
          "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=300&auto=format&fit=crop&q=80",
      },
      {
        user: "David Thorne",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
        rating: 4,
        date: "May 2026",
        comment: `Planviry's neighborhood guide is spot on. We stayed at the Modern Arts district design hotel and had the absolute best dining spots within a 5-minute walk.`,
        image:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&auto=format&fit=crop&q=80",
      },
    ],
    related: ["Paris", "Lisbon", "Vienna"].filter((x) => x !== cityName),
  };
}

const TABS = [
  "Overview",
  "Things to Do",
  "Where to Stay",
  "Itineraries",
  "What's Included",
  "Guest Reviews",
  "Booking Console",
] as const;

function CityPage() {
  const { continent, country, city } = Route.useLoaderData();

  // Get rich data, matching static database or dynamically generating
  const cityKey = city.slug;
  const data = useMemo(() => {
    if (POPULAR_DESTINATIONS[cityKey]) {
      return POPULAR_DESTINATIONS[cityKey];
    }
    return generateCityData(city.name, country.name, continent.name);
  }, [city.name, country.name, continent.name, cityKey]);

  // States
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Overview");
  const [todoFilter, setTodoFilter] = useState<string>("All");
  const [todoSort, setTodoSort] = useState<"Popular" | "Rating" | "Price">("Popular");
  const [selectedItineraryIdx, setSelectedItineraryIdx] = useState<number>(0);
  const [isMapView, setIsMapView] = useState<boolean>(false);
  const [hoveredHotelIdx, setHoveredHotelIdx] = useState<number | null>(null);
  const [selectedNeighborhoodIdx, setSelectedNeighborhoodIdx] = useState<number>(0);

  // Map coordinate center and pins based on neighborhood
  const selectedNeighborhood = data.neighborhoods[selectedNeighborhoodIdx] || data.neighborhoods[0];

  // Filtering things to do
  const filteredThings = useMemo(() => {
    let result = [...data.thingsToDo];
    if (todoFilter !== "All") {
      result = result.filter((item) => item.category === todoFilter);
    }
    // Sort
    if (todoSort === "Rating") {
      result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (todoSort === "Price") {
      const getVal = (p: string) => parseInt(p.replace(/[^0-9]/g, "")) || 0;
      result.sort((a, b) => getVal(a.price) - getVal(b.price));
    } else {
      // Popular (reviews count)
      result.sort((a, b) => b.reviews - a.reviews);
    }
    return result;
  }, [data.thingsToDo, todoFilter, todoSort]);

  // Handle smooth scroll helper
  const handleScrollToSection = (tabName: (typeof TABS)[number]) => {
    setActiveTab(tabName);
    const elementId = tabName.toLowerCase().replace(/\s+/g, "-");
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageShell bgClass="bg-white">
      {/* 1. Immersive Hero Section with Dream Sells & Dynamic Metadata above the fold */}
      <section className="relative w-full h-[70vh] min-h-[500px] border-b-4 border-ink bg-zinc-950 overflow-hidden">
        {/* Background Image / Emotional Hook */}
        <div className="absolute inset-0">
          <img
            src={data.heroImage}
            alt={`${city.name}, ${country.name}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 grayscale scale-105 hover:scale-100 transition-all duration-[4s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Content above the fold */}
        <div className="absolute inset-0 flex flex-col justify-between max-w-7xl mx-auto px-6 py-12 z-10 text-white">
          <div>
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Destinations", to: "/destinations" },
                { label: continent.name, to: `/destinations/${continent.slug}` },
                { label: country.name, to: `/destinations/${continent.slug}/${country.slug}` },
                { label: city.name },
              ]}
              className="text-white/80 hover:text-white"
            />
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-accent/90 border border-ink px-3 py-1 text-xs label-mono text-paper rounded-none uppercase font-bold tracking-widest animate-pulse">
              <Compass className="w-4.5 h-4.5" /> Direct Booking Privileges Enabled
            </div>

            <h1 className="font-display text-6xl md:text-8xl tracking-tight text-white leading-none">
              Explore {city.name}
            </h1>

            <p className="font-display text-xl md:text-2xl italic font-light text-white/90 max-w-2xl leading-relaxed">
              &ldquo;{data.overviewBlurb.split(".")[0]}.&rdquo;
            </p>

            {/* Quick Pricing Snapshot & Social Proof above the fold */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm font-mono border-t border-white/20 mt-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <span className="font-bold text-lg">{data.rating}</span>
                <span className="text-white/60">
                  ({data.reviewsCount} verified traveler reviews)
                </span>
              </div>

              <div className="h-4 w-[1px] bg-white/20 hidden md:block" />

              <div className="flex items-center gap-4">
                <span className="text-white/60">Price Snapshot:</span>
                <span className="bg-white/10 px-2 py-1 border border-white/20 text-xs">
                  Flights from <b className="text-accent">{data.startingFlightPrice}</b>
                </span>
                <span className="bg-white/10 px-2 py-1 border border-white/20 text-xs">
                  Hotels from <b className="text-accent">{data.startingHotelPrice}</b>
                </span>
              </div>
            </div>
          </div>

          {/* Sticky/Interactive scroll to CTA */}
          <div className="flex justify-between items-end gap-4 mt-4">
            <p className="text-xs text-white/50 label-mono">
              GPS: {country.name} · {continent.name}
            </p>
            <button
              onClick={() => handleScrollToSection("Booking Console")}
              className="px-8 py-4 bg-accent text-paper font-display text-lg font-bold border-2 border-ink shadow-brutal hover:bg-white hover:text-ink hover:translate-x-1 hover:-translate-y-1 transition-all cursor-pointer select-none"
            >
              Configure &amp; Book Trip →
            </button>
          </div>
        </div>
      </section>

      {/* 2. Quick Facts Bar (Best Time, Cost, Currency, Flight Time) */}
      <section className="border-b-4 border-ink bg-white sticky top-0 z-30 shadow-sm">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x-2 divide-ink/10 text-sm">
          <div className="py-4 pr-4 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-accent shrink-0" />
            <div>
              <div className="text-[10px] label-mono text-muted-foreground leading-none">
                BEST TIME TO VISIT
              </div>
              <div className="font-display font-bold text-ink mt-1 truncate">{data.bestTime}</div>
            </div>
          </div>

          <div className="py-4 px-0 md:px-4 flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-accent shrink-0" />
            <div>
              <div className="text-[10px] label-mono text-muted-foreground leading-none">
                AVERAGE COST LEVEL
              </div>
              <div className="font-display font-bold text-ink mt-1 truncate">{data.avgCost}</div>
            </div>
          </div>

          <div className="py-4 pr-4 md:px-4 flex items-center gap-3">
            <Clock className="w-5 h-5 text-accent shrink-0" />
            <div>
              <div className="text-[10px] label-mono text-muted-foreground leading-none">
                AVERAGE TRAVEL TIME
              </div>
              <div className="font-display font-bold text-ink mt-1 truncate">{data.flightTime}</div>
            </div>
          </div>

          <div className="py-4 pl-0 md:pl-4 flex items-center gap-3">
            <Compass className="w-5 h-5 text-accent shrink-0" />
            <div>
              <div className="text-[10px] label-mono text-muted-foreground leading-none">
                LOCAL CURRENCY
              </div>
              <div className="font-display font-bold text-ink mt-1 truncate">{data.currency}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Booking Console section (Upfront, transparent pricing widget) */}
      <section id="booking-console" className="bg-white border-b-4 border-ink">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 border-b-2 border-ink pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
                Real-Time Booking Engines
              </span>
              <h2 className="font-display text-3xl md:text-5xl mt-1">
                Lock In Deals to {city.name}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Configure your flights, premium hotels, transit options, and day trips in our
                transparent booking console.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
              <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>Real-time flight and bed availability checked</span>
            </div>
          </div>
          <BookingWidget initialTo={city.name} />
        </div>
      </section>

      {/* Editorial Navigation Tabs */}
      <nav className="border-b-2 border-ink bg-white sticky top-[56px] z-20 overflow-x-auto">
        <div className="mx-auto max-w-7xl px-6 py-3 flex gap-6 label-mono whitespace-nowrap text-xs">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => handleScrollToSection(t)}
              className={`font-bold transition-all border-b-2 pb-1 ${
                activeTab === t
                  ? "text-accent border-accent"
                  : "text-muted-foreground hover:text-ink border-transparent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </nav>

      {/* 3. Overview (Editorial & Dream Blurb) */}
      <section id="overview" className="mx-auto max-w-4xl px-6 py-16 text-center md:text-left">
        <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
          The Editorial Atlas
        </span>
        <h2 className="mt-2 font-display text-3xl md:text-5xl leading-tight">
          A timeless guide to <span className="italic font-normal">{city.name}</span>
        </h2>
        <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground font-light">
          {data.overviewBlurb}
        </p>

        {/* Live Social Proof Quote */}
        <div className="mt-8 p-6 border-l-4 border-accent bg-paper-warm/40 text-sm font-sans italic text-muted-foreground flex gap-3 items-start text-left">
          <span className="text-4xl text-accent font-serif leading-none">&ldquo;</span>
          <div>
            <p>
              Planviry cured all my booking anxieties. The hotels suggested in their neighborhood
              guide are vetted beautifully. Direct upfront pricing let us plan perfectly without
              credit card surprises.
            </p>
            <cite className="block mt-2 font-mono text-xs text-ink font-bold not-italic">
              — Marcus Vance, Travel Writer
            </cite>
          </div>
        </div>
      </section>

      {/* 4. Top Things to Do (Bite-sized, Visual Cards + Interactive Filters) */}
      <section id="things-to-do" className="border-y-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-4 mb-8 gap-4">
            <div>
              <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
                Hand-Vetted Experiences
              </span>
              <h2 className="font-display text-3xl md:text-4xl mt-1">
                Top Attractions &amp; Private Tours
              </h2>
            </div>

            {/* Sorting & Filters bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1 border-2 border-ink p-1 bg-white">
                {["All", "Adventure", "Culture", "Relaxation", "Food & Drink"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setTodoFilter(cat)}
                    className={`px-3 py-1 font-bold transition-all ${
                      todoFilter === cat ? "bg-accent text-paper" : "hover:bg-paper-warm text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Sort:</span>
                <select
                  value={todoSort}
                  onChange={(e) => setTodoSort(e.target.value as any)}
                  className="bg-white border-2 border-ink p-1 font-bold text-ink cursor-pointer focus:outline-none"
                >
                  <option value="Popular">Most Popular</option>
                  <option value="Rating">Highest Rated</option>
                  <option value="Price">Lowest Price</option>
                </select>
              </div>
            </div>
          </div>

          {/* Things to do Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredThings.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">
                  No attractions match the selected filter category.
                </p>
              </div>
            ) : (
              filteredThings.map((todo, idx) => (
                <div
                  key={idx}
                  className="border-2 border-ink bg-white shadow-brutal hover:-translate-y-1 transition-all flex flex-col h-full overflow-hidden"
                >
                  {/* Photo & Category Tag */}
                  <div className="relative aspect-[16/10] border-b-2 border-ink bg-zinc-100">
                    <img
                      src={todo.image}
                      alt={todo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-white text-ink border border-ink px-2.5 py-0.5 text-[10px] font-mono uppercase font-bold tracking-wider">
                      {todo.category}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-ink text-paper px-2 py-0.5 text-[10px] font-mono flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-accent" />
                      <span>{todo.viewers} active views</span>
                    </span>
                  </div>

                  {/* Body & Description */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-accent">
                          <Star className="w-4 h-4 fill-accent" />
                          <span className="font-mono text-xs font-bold text-ink">
                            {todo.rating}
                          </span>
                          <span className="text-muted-foreground text-[10px]">
                            ({todo.reviews} reviews)
                          </span>
                        </div>
                        {todo.urgency && (
                          <span className="text-[10px] font-mono font-bold text-accent bg-accent/10 px-1.5 py-0.5">
                            {todo.urgency}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl leading-tight font-bold text-ink">
                        {todo.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {todo.desc}
                      </p>
                    </div>

                    {/* Footer Pricing transparency & instant booking CTA */}
                    <div className="mt-6 pt-3 border-t border-ink/10 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[9px] font-mono text-muted-foreground leading-none">
                          UPFRONT PRICING
                        </div>
                        <div className="font-display text-2xl font-bold text-ink mt-0.5">
                          {todo.price}{" "}
                          <span className="text-xs font-sans font-normal text-muted-foreground">
                            total
                          </span>
                        </div>
                        <div className="text-[9px] text-accent font-bold font-mono">
                          Taxes &amp; resort fees included
                        </div>
                      </div>
                      <button
                        onClick={() => handleScrollToSection("Booking Console")}
                        className="border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold hover:bg-ink hover:text-paper transition-all cursor-pointer select-none"
                      >
                        Reserve Spot
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 5. Where to Stay (Neighborhood guide, picks, interactive map view toggle) */}
      <section id="where-to-stay" className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-4 mb-8 gap-4">
            <div>
              <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
                Vetted Stays &amp; Neighborhoods
              </span>
              <h2 className="font-display text-3xl md:text-4xl mt-1">
                Where to Lodge in {city.name}
              </h2>
            </div>

            {/* Map View Toggle button */}
            <button
              onClick={() => setIsMapView(!isMapView)}
              className="flex items-center gap-2 border-2 border-ink px-4 py-2 bg-white hover:bg-paper-warm transition-all font-mono text-xs font-bold select-none cursor-pointer"
            >
              <MapIcon className="w-4 h-4 text-accent" />
              <span>{isMapView ? "Toggle Grid Layout" : "Interactive Map View"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left side: Neighborhood list & description */}
            <div className="lg:col-span-4 space-y-6">
              <div className="border-b border-ink/20 pb-2">
                <span className="label-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Local Districts
                </span>
              </div>

              <div className="space-y-3">
                {data.neighborhoods.map((n: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedNeighborhoodIdx(idx)}
                    className={`w-full text-left p-4 border-2 border-ink transition-all flex flex-col text-sm gap-1 cursor-pointer select-none ${
                      selectedNeighborhoodIdx === idx
                        ? "bg-ink text-paper shadow-brutal translate-x-1"
                        : "bg-white text-ink hover:bg-paper-warm"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-display font-bold text-lg">{n.name}</span>
                      <span
                        className={`text-[10px] font-mono uppercase font-bold ${selectedNeighborhoodIdx === idx ? "text-accent" : "text-muted-foreground"}`}
                      >
                        Select
                      </span>
                    </div>
                    <p
                      className={`text-xs line-clamp-2 ${selectedNeighborhoodIdx === idx ? "text-paper/80" : "text-muted-foreground"}`}
                    >
                      {n.description}
                    </p>
                  </button>
                ))}
              </div>

              {/* Vetted badge */}
              <div className="p-4 border-2 border-dashed border-ink bg-paper-warm/20 flex gap-3 items-center">
                <Check className="w-5 h-5 text-accent shrink-0" />
                <p className="text-xs text-muted-foreground">
                  Our agents physically audit each recommended hotel. Direct APIs pull exact
                  availability on checkout.
                </p>
              </div>
            </div>

            {/* Right side: Hotels list OR Map View */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {isMapView ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="w-full aspect-[16/10] border-4 border-ink relative bg-sky-50 overflow-hidden shadow-brutal"
                  >
                    {/* Map Water backdrop */}
                    <div className="absolute inset-0 bg-sky-100 flex items-center justify-center font-mono text-sky-200 uppercase font-black text-6xl tracking-widest pointer-events-none select-none">
                      Water Body
                    </div>

                    {/* Map Land overlay */}
                    <div className="absolute -left-10 -top-10 w-[110%] h-[110%] bg-amber-50/50 rounded-[20%] border-4 border-dashed border-ink/10 flex items-center justify-center font-mono text-zinc-300 uppercase font-bold text-xs pointer-events-none select-none">
                      Mainland Area
                    </div>

                    {/* Stylized streets inside the canvas */}
                    <div className="absolute left-0 right-0 top-[40%] h-1 bg-zinc-300/60 rotate-12" />
                    <div className="absolute left-0 right-0 top-[60%] h-1 bg-zinc-300/60 -rotate-12" />
                    <div className="absolute left-[30%] top-0 bottom-0 w-1 bg-zinc-300/60" />
                    <div className="absolute left-[70%] top-0 bottom-0 w-1 bg-zinc-300/60 rotate-45" />

                    {/* Interactive Marker Pins */}
                    {selectedNeighborhood.hotels.map((hotel: any, hIdx: number) => (
                      <div
                        key={hIdx}
                        style={{ left: `${hotel.coordinates.x}%`, top: `${hotel.coordinates.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
                        onMouseEnter={() => setHoveredHotelIdx(hIdx)}
                        onMouseLeave={() => setHoveredHotelIdx(null)}
                      >
                        <div className="cursor-pointer flex flex-col items-center">
                          {/* Pin */}
                          <div
                            className={`p-1.5 rounded-full border-2 border-ink shadow-sm transition-all ${
                              hoveredHotelIdx === hIdx ? "bg-accent scale-125" : "bg-white"
                            }`}
                          >
                            <MapPin
                              className={`w-4 h-4 ${hoveredHotelIdx === hIdx ? "text-paper" : "text-accent"}`}
                            />
                          </div>

                          {/* Hover card popup popup on pins */}
                          <div
                            className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white border-2 border-ink p-2 text-xs shadow-brutal transition-all ${
                              hoveredHotelIdx === hIdx
                                ? "opacity-100 visible pointer-events-auto"
                                : "opacity-0 invisible pointer-events-none"
                            }`}
                          >
                            <h4 className="font-bold leading-tight truncate text-ink">
                              {hotel.name}
                            </h4>
                            <div className="flex items-center gap-1 text-accent mt-1">
                              <Star className="w-3 h-3 fill-accent" />
                              <span className="font-mono text-[10px] text-ink font-bold">
                                {hotel.rating}
                              </span>
                            </div>
                            <div className="flex items-center justify-between mt-1 pt-1 border-t border-ink/10">
                              <span className="font-bold text-accent font-mono">
                                {hotel.price}
                                <span className="text-[10px] font-normal text-muted-foreground">
                                  /nt
                                </span>
                              </span>
                              <span className="text-[9px] font-mono text-muted-foreground">
                                All-in
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Map Guide Overlay */}
                    <div className="absolute bottom-4 left-4 bg-white border-2 border-ink p-3 text-xs z-20 shadow-sm font-mono space-y-1">
                      <div className="font-bold text-ink uppercase border-b border-ink/20 pb-1 mb-1">
                        District: {selectedNeighborhood.name}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 bg-accent rounded-full" /> Recommended Lodge
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 bg-sky-200 border border-ink" /> Ocean Front
                        Area
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    {selectedNeighborhood.hotels.map((hotel: any, hIdx: number) => (
                      <div
                        key={hIdx}
                        className="border-2 border-ink bg-white shadow-brutal hover:-translate-y-0.5 transition-all flex flex-col h-full overflow-hidden"
                      >
                        <div className="relative h-48 bg-zinc-100 border-b-2 border-ink">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                          />
                          <span className="absolute bottom-2 left-2 bg-white text-ink border border-ink px-2 py-0.5 text-[10px] font-mono flex items-center gap-1">
                            <Star className="w-3 h-3 fill-accent text-accent" />
                            <span className="font-bold">{hotel.rating}</span>
                            <span className="text-muted-foreground">({hotel.reviews} reviews)</span>
                          </span>
                          <span className="absolute top-2 right-2 bg-accent text-paper px-2 py-0.5 text-[10px] font-mono">
                            {hotel.urgency}
                          </span>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-display text-xl font-bold leading-tight text-ink">
                              {hotel.name}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              Located beautifully inside {selectedNeighborhood.name}. Vetted
                              amenities, clean breakfast included.
                            </p>
                          </div>

                          <div className="mt-6 pt-3 border-t border-ink/10 flex items-center justify-between">
                            <div>
                              <div className="text-[10px] font-mono text-muted-foreground leading-none">
                                TOTAL NIGHTLY RATE
                              </div>
                              <div className="font-display text-2xl font-bold mt-0.5">
                                {hotel.price}{" "}
                                <span className="text-xs font-sans font-normal text-muted-foreground">
                                  / night
                                </span>
                              </div>
                              <div className="text-[9px] text-accent font-bold font-mono">
                                No hidden fees at booking
                              </div>
                            </div>
                            <button
                              onClick={() => handleScrollToSection("Booking Console")}
                              className="border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold hover:bg-ink hover:text-paper transition-all select-none cursor-pointer"
                            >
                              Check Dates
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sample Itineraries (3 days vs 7 days tab toggle, gives people a plan) */}
      <section id="itineraries" className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
              Wanderlust Blueprints
            </span>
            <h2 className="font-display text-3xl md:text-5xl mt-1">
              Ready-to-Go Travel Blueprints
            </h2>
            <p className="text-muted-foreground text-sm mt-3">
              We did the sequencing for you. Toggle between different durations to view our
              hour-by-hour recommended travel paths.
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex justify-center mb-8">
            <div className="flex border-2 border-ink p-1 bg-white">
              {data.itineraries.map((it: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedItineraryIdx(idx)}
                  className={`px-5 py-2 font-mono text-sm font-bold transition-all cursor-pointer select-none ${
                    selectedItineraryIdx === idx
                      ? "bg-accent text-paper shadow-sm"
                      : "hover:bg-paper-warm text-ink"
                  }`}
                >
                  {it.title}
                </button>
              ))}
            </div>
          </div>

          {/* Itinerary Timeline */}
          <div className="max-w-4xl mx-auto bg-white border-2 border-ink p-6 md:p-10 shadow-brutal space-y-10">
            {data.itineraries[selectedItineraryIdx]?.days.map((dayObj: any, dayIdx: number) => (
              <div
                key={dayIdx}
                className="relative pl-6 md:pl-10 border-l-2 border-ink last:border-transparent pb-6 last:pb-0"
              >
                {/* Timeline Circle */}
                <div className="absolute -left-[11px] top-0.5 w-5 h-5 rounded-full border-2 border-ink bg-accent flex items-center justify-center font-mono text-[10px] font-bold text-paper shadow-sm">
                  {dayObj.day}
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="label-mono text-xs text-accent font-bold uppercase tracking-widest">
                      DAY {dayObj.day}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-ink mt-0.5">
                      {dayObj.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{dayObj.description}</p>
                  </div>

                  <div className="grid gap-3 bg-paper-warm/20 p-4 border-2 border-dashed border-ink/20">
                    {dayObj.activities.map((act: any, actIdx: number) => (
                      <div key={actIdx} className="flex gap-4 text-xs font-mono">
                        <span className="text-accent font-bold w-16 shrink-0">{act.time}</span>
                        <div>
                          <h4 className="text-ink font-bold font-sans text-sm">{act.title}</h4>
                          <p className="text-muted-foreground font-sans mt-0.5">{act.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. What's Included & Excluded (Transparency build trusts, reduces bounces) */}
      <section id="what's-included" className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* What is included */}
            <div className="border-2 border-ink p-6 md:p-8 bg-emerald-50/20 shadow-sm space-y-4">
              <h3 className="font-display text-2xl font-bold text-ink flex items-center gap-2">
                <Check className="w-6 h-6 text-emerald-600" />
                <span>Vetted Inclusions with Planviry</span>
              </h3>
              <p className="text-xs text-muted-foreground">
                When reserving hotel and attraction tickets through our integrated search:
              </p>
              <ul className="space-y-3 font-sans text-sm text-ink">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Total Upfront Taxes Included</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      No surprise local tourism taxes or mandatory hotel resort fees added at
                      check-in.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Free 24-Hour Cancellation</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Cancel flight and lodge itineraries 24 hours prior to trip start with absolute
                      zero penalty.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>24/7 Agent WhatsApp Hotline</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Direct chat access to local verified travel advisors to update itinerary steps
                      or schedules.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* What is excluded */}
            <div className="border-2 border-ink p-6 md:p-8 bg-rose-50/20 shadow-sm space-y-4">
              <h3 className="font-display text-2xl font-bold text-ink flex items-center gap-2">
                <X className="w-6 h-6 text-rose-600" />
                <span>Exclusions (To help you plan)</span>
              </h3>
              <p className="text-xs text-muted-foreground">
                We value your trust. Here are things not bundled in standard travel pack pricing:
              </p>
              <ul className="space-y-3 font-sans text-sm text-ink">
                <li className="flex gap-3">
                  <X className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Personal Souvenirs &amp; Lunch Dining</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Except for specific culinary experiences, daily restaurant spending is managed
                      by yourself.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <X className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Local Entry Visas</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Visa-on-arrival or electronic entry documents must be secured by travelers
                      directly.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <X className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Optional Trip Luggage Overweight Fees</strong>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Extra bags exceedances beyond standard 20kg limits are managed with airline
                      carriers directly.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. User Photos & Reviews (Woven throughout, authentic reviews convert better) */}
      <section id="guest-reviews" className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-4 mb-8 gap-4">
            <div>
              <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
                Real Traveler Reviews
              </span>
              <h2 className="font-display text-3xl md:text-4xl mt-1">
                Verified Experiences from {city.name}
              </h2>
            </div>
            <div className="flex items-center gap-2 bg-ink text-paper px-3 py-1 text-xs font-mono uppercase tracking-wider">
              <Users className="w-4 h-4 text-accent" /> Vetted by Planviry Verified Bookings
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.reviews.map((rev: any, rIdx: number) => (
              <div
                key={rIdx}
                className="border-2 border-ink bg-white p-6 shadow-brutal hover:-translate-y-0.5 transition-all flex flex-col justify-between h-full space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={rev.avatar}
                        alt={rev.user}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-cover rounded-full border-2 border-ink"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-ink leading-none">{rev.user}</h4>
                        <span className="text-[10px] text-muted-foreground font-mono leading-none">
                          {rev.date} · Verified Stay
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground italic font-sans leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                {rev.image && (
                  <div className="aspect-[16/9] w-full bg-zinc-100 border-2 border-ink overflow-hidden">
                    <img
                      src={rev.image}
                      alt="Travel Snap"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Related Destinations ("People who liked Bali also considered...") */}
      <section className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <span className="label-mono uppercase text-xs font-bold text-accent tracking-widest">
            Alternative Horizons
          </span>
          <h2 className="font-display text-2xl md:text-3xl mt-1 mb-8">
            Travelers Who Explored {city.name} Also Considered
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {data.related.map((relName: string, idx: number) => {
              const relSlug = relName.toLowerCase().replace(/[^a-z0-9]/g, "-");
              return (
                <div
                  key={idx}
                  className="border-2 border-ink p-4 bg-white shadow-brutal hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-xl font-bold text-ink">{relName}</h4>
                      <span className="bg-accent text-paper text-[9px] font-mono px-1.5 py-0.5">
                        High Match
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                      Stunning architecture, incredible food options, and direct Planviry travel
                      pack deals available.
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-ink/10 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">
                      Flights from $450
                    </span>
                    <button
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        // Simple page jump or alert
                      }}
                      className="text-accent hover:underline text-xs font-mono font-bold"
                    >
                      View Guide →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
