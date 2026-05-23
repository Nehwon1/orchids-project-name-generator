export const hotels = [
  {
    id: 1,
    name: "The Grand Jaco Palace",
    location: "Accra, Ghana",
    city: "Accra",
    country: "Ghana",
    price: 280,
    currency: "USD",
    rating: 4.9,
    reviewCount: 324,
    stars: 5,
    type: "luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
    ],
    amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Bar", "Room Service", "Parking", "Airport Shuttle"],
    description: "Experience unmatched luxury at The Grand Jaco Palace, Accra's most prestigious address. Set against panoramic city views, this 5-star masterpiece combines contemporary African design with world-class hospitality. Every detail is crafted to perfection.",
    featured: true,
    badge: "Best Seller",
    rooms: [
      { type: "Deluxe Room", price: 280, size: "45 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Superior Suite", price: 450, size: "80 sqm", beds: "1 King Bed + Living Area", guests: 3, available: true },
      { type: "Presidential Suite", price: 850, size: "150 sqm", beds: "2 King Beds + Full Suite", guests: 4, available: false },
    ],
    reviews: [
      { name: "Sarah M.", rating: 5, date: "March 2025", comment: "Absolutely stunning hotel. The service was impeccable and the rooms were breathtaking.", avatar: "S" },
      { name: "James K.", rating: 5, date: "February 2025", comment: "Best hotel experience I've had in West Africa. The Grand Palace truly lives up to its name.", avatar: "J" },
      { name: "Amina D.", rating: 4, date: "January 2025", comment: "Gorgeous property with amazing staff. The restaurant serves world-class cuisine.", avatar: "A" },
    ]
  },
  {
    id: 2,
    name: "Jaco Beachfront Resort",
    location: "Cape Coast, Ghana",
    city: "Cape Coast",
    country: "Ghana",
    price: 195,
    currency: "USD",
    rating: 4.7,
    reviewCount: 218,
    stars: 4,
    type: "resort",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
      "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=1200&q=80",
    ],
    amenities: ["Beach Access", "Free WiFi", "Pool", "Restaurant", "Water Sports", "Bar", "Room Service", "Spa"],
    description: "Wake up to the sound of waves at Jaco Beachfront Resort. Nestled on the pristine shores of Cape Coast, this stunning resort offers direct beach access, vibrant water sports, and a dining experience that celebrates coastal flavors.",
    featured: true,
    badge: "Beach Front",
    rooms: [
      { type: "Garden View Room", price: 195, size: "35 sqm", beds: "1 Queen Bed", guests: 2, available: true },
      { type: "Ocean View Room", price: 260, size: "40 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Beach Villa", price: 420, size: "90 sqm", beds: "2 King Beds", guests: 4, available: true },
    ],
    reviews: [
      { name: "David O.", rating: 5, date: "April 2025", comment: "Paradise! The beach views are unreal and the staff make you feel like royalty.", avatar: "D" },
      { name: "Lisa T.", rating: 4, date: "March 2025", comment: "Perfect beach getaway. The water sports activities were fantastic.", avatar: "L" },
    ]
  },
  {
    id: 3,
    name: "Jaco City Business Hotel",
    location: "Lagos, Nigeria",
    city: "Lagos",
    country: "Nigeria",
    price: 165,
    currency: "USD",
    rating: 4.5,
    reviewCount: 156,
    stars: 4,
    type: "business",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
    amenities: ["Free WiFi", "Business Center", "Conference Rooms", "Restaurant", "Gym", "Airport Transfer", "Parking"],
    description: "The premier choice for business travelers in Lagos. Jaco City Business Hotel delivers seamless connectivity, state-of-the-art conference facilities, and strategic location in the heart of the business district.",
    featured: true,
    badge: "Business Choice",
    rooms: [
      { type: "Standard Room", price: 165, size: "32 sqm", beds: "1 Queen Bed", guests: 2, available: true },
      { type: "Business Room", price: 220, size: "42 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Executive Suite", price: 380, size: "75 sqm", beds: "1 King Bed + Office Area", guests: 2, available: true },
    ],
    reviews: [
      { name: "Michael A.", rating: 5, date: "May 2025", comment: "Excellent for business travel. Fast WiFi and great conference facilities.", avatar: "M" },
    ]
  },
  {
    id: 4,
    name: "Jaco Nairobi Skyline",
    location: "Nairobi, Kenya",
    city: "Nairobi",
    country: "Kenya",
    price: 240,
    currency: "USD",
    rating: 4.8,
    reviewCount: 289,
    stars: 5,
    type: "luxury",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      "https://images.unsplash.com/photo-1574691250077-03a929faece5?w=1200&q=80",
    ],
    amenities: ["Free WiFi", "Rooftop Pool", "Spa", "Fine Dining", "Gym", "Safari Desk", "Bar", "Concierge"],
    description: "Perched high above the Nairobi skyline, Jaco Nairobi Skyline offers breathtaking panoramic views of the city and beyond. A gateway to East Africa's finest safari experiences, combined with urban luxury.",
    featured: false,
    badge: "Safari Gateway",
    rooms: [
      { type: "City View Room", price: 240, size: "40 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Skyline Suite", price: 400, size: "85 sqm", beds: "1 King Bed + Lounge", guests: 3, available: true },
    ],
    reviews: [
      { name: "Grace N.", rating: 5, date: "April 2025", comment: "Incredible views and world-class service. The safari desk arranged an amazing trip.", avatar: "G" },
    ]
  },
  {
    id: 5,
    name: "Jaco Marrakech Riad",
    location: "Marrakech, Morocco",
    city: "Marrakech",
    country: "Morocco",
    price: 310,
    currency: "USD",
    rating: 4.9,
    reviewCount: 412,
    stars: 5,
    type: "boutique",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
    ],
    amenities: ["Free WiFi", "Rooftop Terrace", "Hammam", "Restaurant", "Courtyard Pool", "Spa", "Guided Tours"],
    description: "Step into a world of Moorish splendour at Jaco Marrakech Riad. This meticulously restored 16th-century riad combines authentic Moroccan architecture with contemporary luxury, offering an intimate and unforgettable experience.",
    featured: false,
    badge: "Cultural Gem",
    rooms: [
      { type: "Traditional Room", price: 310, size: "38 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Pasha Suite", price: 550, size: "100 sqm", beds: "1 King Bed + Salon", guests: 2, available: true },
    ],
    reviews: [
      { name: "Pierre L.", rating: 5, date: "March 2025", comment: "Magical place. The architecture, the food, the hospitality - all extraordinary.", avatar: "P" },
    ]
  },
  {
    id: 6,
    name: "Jaco Safari Lodge",
    location: "Kruger, South Africa",
    city: "Kruger",
    country: "South Africa",
    price: 520,
    currency: "USD",
    rating: 4.9,
    reviewCount: 178,
    stars: 5,
    type: "lodge",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
    ],
    amenities: ["Game Drives", "Private Pool", "Fine Dining", "Spa", "Bush Walks", "WiFi", "All Inclusive"],
    description: "The ultimate African safari experience. Jaco Safari Lodge places you in the heart of the African wilderness, where the Big Five roam freely. Luxurious en-suite chalets, gourmet bush dining, and expert rangers.",
    featured: false,
    badge: "All Inclusive",
    rooms: [
      { type: "Bush Chalet", price: 520, size: "55 sqm", beds: "1 King Bed", guests: 2, available: true },
      { type: "Family Suite", price: 820, size: "110 sqm", beds: "2 King Beds", guests: 4, available: false },
    ],
    reviews: [
      { name: "Emma W.", rating: 5, date: "February 2025", comment: "Once in a lifetime experience. Saw all the Big Five on our first morning drive!", avatar: "E" },
    ]
  },
];

export const destinations = [
  { name: "Accra", country: "Ghana", image: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?w=600&q=80", hotels: 24 },
  { name: "Lagos", country: "Nigeria", image: "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=600&q=80", hotels: 31 },
  { name: "Nairobi", country: "Kenya", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80", hotels: 18 },
  { name: "Cape Town", country: "South Africa", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80", hotels: 42 },
  { name: "Marrakech", country: "Morocco", image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80", hotels: 27 },
  { name: "Dar es Salaam", country: "Tanzania", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80", hotels: 15 },
];

export const testimonials = [
  {
    id: 1,
    name: "Kwame Mensah",
    role: "Business Executive",
    location: "Accra, Ghana",
    rating: 5,
    comment: "Jaco Hotels has completely transformed how I book business travel across Africa. The platform is seamless, the hotels are exceptional, and the customer service is outstanding. I use it every single trip.",
    avatar: "KM",
    date: "May 2025"
  },
  {
    id: 2,
    name: "Fatima Al-Hassan",
    role: "Travel Blogger",
    location: "Casablanca, Morocco",
    rating: 5,
    comment: "As someone who travels for a living, I need reliable hotel bookings. Jaco delivers every time. Their curated selection of properties across Africa is unmatched, and the deals are genuinely amazing.",
    avatar: "FA",
    date: "April 2025"
  },
  {
    id: 3,
    name: "Chukwuemeka Obi",
    role: "Entrepreneur",
    location: "Lagos, Nigeria",
    rating: 5,
    comment: "From the moment you land on the website to the moment you check out of the hotel, Jaco makes everything effortless. The premium hotels they list are truly world-class. Highly recommend!",
    avatar: "CO",
    date: "March 2025"
  },
  {
    id: 4,
    name: "Amara Diallo",
    role: "Wedding Planner",
    location: "Dakar, Senegal",
    rating: 5,
    comment: "I've used Jaco for multiple honeymoon and wedding anniversary bookings. The luxury properties they offer always exceed expectations. My clients are always thrilled with the results.",
    avatar: "AD",
    date: "April 2025"
  },
];

export const offers = [
  {
    id: 1,
    title: "Early Bird Special",
    discount: "30%",
    description: "Book 30 days in advance and save big on selected luxury hotels",
    validUntil: "June 30, 2025",
    code: "EARLY30",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    color: "from-wine to-wine-dark"
  },
  {
    id: 2,
    title: "Weekend Escape",
    discount: "20%",
    description: "Treat yourself to a weekend getaway at our partner beach resorts",
    validUntil: "December 31, 2025",
    code: "WEEKEND20",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
    color: "from-amber-600 to-amber-800"
  },
  {
    id: 3,
    title: "Business Traveler",
    discount: "15%",
    description: "Exclusive rates for our registered business account holders",
    validUntil: "Ongoing",
    code: "BIZJACO",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=80",
    color: "from-slate-700 to-slate-900"
  },
];
