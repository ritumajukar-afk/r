// Mock Product Database for Aura (Indian Rupees INR)
const products = [
  {
    id: "prod-1",
    name: "AeroSound H9 Max",
    tagline: "High-fidelity wireless noise cancelling headphones",
    price: 29999.00,
    discountPrice: 25999.00,
    category: "audio",
    rating: 4.8,
    reviewsCount: 124,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Active Noise Cancellation (ANC)",
      "Up to 45 hours of battery life",
      "Spatial audio with dynamic head tracking",
      "Ultra-soft memory foam earcups"
    ],
    specifications: {
      "Driver Size": "40mm Dynamic",
      "Frequency Response": "4Hz - 40kHz",
      "Connectivity": "Bluetooth 5.2 / 3.5mm Aux",
      "Weight": "250g",
      "Water Resistance": "IPX4 Splashproof"
    },
    description: "Experience sound in its purest form. The AeroSound H9 Max combines industry-leading active noise cancellation with premium acoustic design. Engineered with a custom 40mm driver, it delivers rich bass, accurate mids, and pristine highs. The ergonomic headband and plush memory foam earcups ensure maximum comfort for long listening sessions.",
    stock: 15,
    isFeatured: true,
    badge: "Sale",
    reviews: [
      { user: "Sarah K.", rating: 5, date: "2026-05-12", comment: "The noise cancellation is magical. Sounds better than anything I've owned!" },
      { user: "Marcus L.", rating: 4, date: "2026-05-30", comment: "Super comfortable, battery life is outstanding. Wish it came with a hard case." }
    ]
  },
  {
    id: "prod-2",
    name: "Chronos Watch Series 4",
    tagline: "Next-generation smartwatch with health diagnostics",
    price: 19999.00,
    discountPrice: null,
    category: "wearables",
    rating: 4.6,
    reviewsCount: 88,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Real-time ECG & Blood Oxygen monitoring",
      "Always-on Retina OLED display",
      "50m water resistance (swimproof)",
      "Sleek aerospace-grade aluminum chassis"
    ],
    specifications: {
      "Display Size": "1.78-inch OLED",
      "Battery Life": "Up to 3 days (normal use)",
      "Sensors": "Heart Rate, ECG, SpO2, Accelerometer, Gyro",
      "OS Compatibility": "iOS & Android",
      "Strap Material": "Fluoroelastomer / Leather"
    },
    description: "Your health, at a glance. The Chronos Watch Series 4 features advanced sensor arrays that track your sleep phases, heart variability, blood oxygen level, and activity patterns. Housed in a beautifully polished aerospace-grade aluminum body, it blends seamlessly with both athletic wear and formal attire.",
    stock: 22,
    isFeatured: true,
    badge: "Popular",
    reviews: [
      { user: "David T.", rating: 5, date: "2026-06-01", comment: "The fitness tracking is incredibly detailed. Display is bright and responsive." },
      { user: "Elena R.", rating: 4, date: "2026-06-10", comment: "Excellent build quality. Battery life is solid, usually charging it every 3 days." }
    ]
  },
  {
    id: "prod-3",
    name: "Lumina Halo Light",
    tagline: "Smart ambient light ring with circadian sync",
    price: 9999.00,
    discountPrice: 7999.00,
    category: "smarthome",
    rating: 4.7,
    reviewsCount: 65,
    images: [
      "https://images.unsplash.com/photo-1507646227500-4d389b0012be?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "16 million colors with customizable gradient maps",
      "Circadian lighting matches natural sunlight cycles",
      "Smart speaker voice control integration",
      "Elegant minimalist brushed aluminum base"
    ],
    specifications: {
      "Light Source": "RGBIC LED Ring",
      "Luminous Flux": "1200 lumens",
      "Power consumption": "15W",
      "Connectivity": "Wi-Fi 2.4GHz / Bluetooth",
      "Control Mode": "App, Voice, Touch Panel"
    },
    description: "Align your home lighting with your biological clock. The Lumina Halo Light dynamically adjusts its color temperature and brightness throughout the day, transitioning from energizing cool white in the morning to relaxing warm amber at night. Command it using your smart assistant or our custom mobile app.",
    stock: 8,
    isFeatured: false,
    badge: "Sale",
    reviews: [
      { user: "Olivia G.", rating: 5, date: "2026-05-18", comment: "This light completely transformed my home office. Circadian mode works wonders!" }
    ]
  },
  {
    id: "prod-4",
    name: "KeyCraft MK-75",
    tagline: "Gasket-mounted mechanical keyboard with linear switches",
    price: 14999.00,
    discountPrice: null,
    category: "workspace",
    rating: 4.9,
    reviewsCount: 142,
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Hot-swappable 5-pin PCB sockets",
      "Premium double-shot PBT cherry profile keycaps",
      "Gasket mounted structure with triple damping foam",
      "Pre-lubed linear custom switches (Aura Yellows)"
    ],
    specifications: {
      "Layout": "75% Layout (82 Keys)",
      "Switch Type": "Pre-lubed Linear (45g actuation)",
      "Backlight": "South-facing RGB LEDs",
      "Case Material": "CNC Anodized Aluminum",
      "Connectivity": "USB-C / 2.4Ghz Wireless / Bluetooth 5.1"
    },
    description: "Typing perfection. Designed for professionals and enthusiasts alike, the KeyCraft MK-75 delivers a satisfyingly deep 'thock' sound signature and butter-smooth linear keystrokes. Built with a heavy CNC-machined aluminum body and high-quality internal gasket mount sheets, it eliminates typing fatigue and case ping.",
    stock: 5,
    isFeatured: true,
    badge: "Best Seller",
    reviews: [
      { user: "Arthur P.", rating: 5, date: "2026-04-20", comment: "Literally the best pre-built keyboard on the market. Switches are butter-smooth." },
      { user: "Chloe M.", rating: 5, date: "2026-05-25", comment: "Excellent build. Heavy, doesn't slide on desk, and sounds incredible right out of the box." }
    ]
  },
  {
    id: "prod-5",
    name: "Nomad Tech Backpack",
    tagline: "Water-resistant commuter backpack with layout organization",
    price: 12999.00,
    discountPrice: 10999.00,
    category: "travel",
    rating: 4.7,
    reviewsCount: 95,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "1680D Ballistic Cordura nylon construction",
      "Dedicated padded sleeve for up to 16\" laptops",
      "Hidden anti-theft passport pocket on back panel",
      "Luggage pass-through strap for travel integration"
    ],
    specifications: {
      "Capacity": "22 Liters",
      "Dimensions": "48 x 32 x 16 cm",
      "Weight": "1.1 kg",
      "Fabric": "Cordura Ballistic 1680D with DWR Coating",
      "Zippers": "YKK AquaGuard weather-resistant"
    },
    description: "Travel lighter, organize smarter. The Nomad Tech Backpack protects all your daily devices while keeping cord clutter at bay. Featuring dedicated compartments for your tablet, notebook, battery bank, and water bottle, it is the ultimate companion for modern commuters and weekend flyers.",
    stock: 30,
    isFeatured: false,
    badge: "Sale",
    reviews: [
      { user: "Liam W.", rating: 4, date: "2026-06-03", comment: "Fits my 16 inch MacBook Pro perfectly. Extremely sturdy and water repellent." }
    ]
  },
  {
    id: "prod-6",
    name: "Aura Soundbar Mini",
    tagline: "Compact soundbar with Dolby Atmos and multi-room sync",
    price: 17999.00,
    discountPrice: null,
    category: "audio",
    rating: 4.5,
    reviewsCount: 41,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Dolby Atmos virtual surround sound integration",
      "Dual passive radiators for rich bass without subwoofer",
      "Wi-Fi streaming with Apple AirPlay 2 and Chromecast",
      "Sleek visual styling with woven textile grill"
    ],
    specifications: {
      "Channels": "2.1 Virtual Surround",
      "Power Output": "80W RMS",
      "Inputs": "HDMI eARC, Optical Toslink, Bluetooth 5.0",
      "Dimensions": "55 x 7 x 10 cm",
      "Weight": "2.3 kg"
    },
    description: "Cinematic audio scaled for smaller spaces. The Aura Soundbar Mini delivers room-filling sound and crisp dialogue using proprietary beamforming technology. Set it under your TV or monitor, or sync it via Wi-Fi with other Aura speakers to play music in perfect harmony throughout your home.",
    stock: 12,
    isFeatured: false,
    badge: "New",
    reviews: [
      { user: "Sam B.", rating: 5, date: "2026-06-08", comment: "Surprising amount of bass from such a compact unit. HDMI ARC support is fantastic." }
    ]
  },
  {
    id: "prod-7",
    name: "ErgoForm Office Chair",
    tagline: "Fully adjustable mesh chair for ergonomic back support",
    price: 39999.00,
    discountPrice: 34999.00,
    category: "workspace",
    rating: 4.8,
    reviewsCount: 210,
    images: [
      "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Dynamic auto-weight sensing lumbar support system",
      "4D adjustable armrests (height, angle, depth, width)",
      "Premium breathable elastic Korean filament mesh",
      "Aluminum alloy base with silent polyurethane casters"
    ],
    specifications: {
      "Seat Height": "45 - 55 cm",
      "Tilt Recline": "90 to 135 degrees",
      "Weight Capacity": "150 kg (330 lbs)",
      "Frame Material": "Fiber-glass reinforced nylon & Aluminum",
      "Certification": "BIFMA / SGS approved"
    },
    description: "Invest in your posture, elevate your productivity. The ErgoForm Office Chair features a weight-responsive suspension mesh that adapts to your spinal curve and shifts automatically as you tilt. Say goodbye to mid-day fatigue with our high-end, responsive sitting system.",
    stock: 6,
    isFeatured: true,
    badge: "Sale",
    reviews: [
      { user: "Michael S.", rating: 5, date: "2026-05-05", comment: "My lower back pain disappeared within a week. Highly adjustable and very cool in summer." },
      { user: "Jessica W.", rating: 4, date: "2026-05-19", comment: "Beautiful design, feels very heavy duty. Assembly took about 20 minutes." }
    ]
  },
  {
    id: "prod-8",
    name: "Nomad Thermo Flask",
    tagline: "Double-walled vacuum insulated titanium travel flask",
    price: 6499.00,
    discountPrice: null,
    category: "travel",
    rating: 4.6,
    reviewsCount: 52,
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Pure titanium structure leaves no metallic taste",
      "Vacuum insulation keeps hot for 12h, cold for 24h",
      "Leakproof cap with tactile wood-grain handle insert",
      "Ultra-lightweight design (30% lighter than steel)"
    ],
    specifications: {
      "Capacity": "600ml (20 oz)",
      "Material": "Grade 1 Pure Titanium, Food-Grade Silicone",
      "Diameter": "7.2 cm",
      "Height": "24 cm",
      "Weight": "180g"
    },
    description: "The ultimate hydration vessel for modern explorers. Made of grade 1 pure titanium, this travel flask is incredibly light, durable, and biocompatible—ensuring your coffee, tea, or cold water retains its exact original flavor. The vacuum chamber provides stellar temperature control in all seasons.",
    stock: 40,
    isFeatured: false,
    badge: "New",
    reviews: [
      { user: "Fiona H.", rating: 5, date: "2026-06-11", comment: "So light I forget it's in my bag. The titanium looks absolutely gorgeous." }
    ]
  },
  {
    id: "prod-9",
    name: "AeroBuds Pro",
    tagline: "Ultra-lightweight wireless earbuds with active noise cancellation",
    price: 14999.00,
    discountPrice: 12999.00,
    category: "audio",
    rating: 4.7,
    reviewsCount: 92,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f4f?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Hybrid Active Noise Cancellation up to 40dB",
      "6-mic crystal clear call technology",
      "IPX7 water and sweat resistance",
      "Up to 32 hours total playtime with charging case"
    ],
    specifications: {
      "Driver": "11mm Dynamic Graphene",
      "Bluetooth": "Bluetooth 5.3",
      "Battery Life": "8h (buds) / 32h (case)",
      "Charging": "Qi Wireless & USB-C",
      "Codec": "LDAC, AAC, SBC"
    },
    description: "Sound that moves you, designed to stay. AeroBuds Pro feature high-performance graphene drivers that deliver expansive clarity and rich bass. Engineered with a hybrid ANC system, they block out surrounding noise, letting you focus on your tracks or calls. The pocket-sized case supports wireless charging for true convenience on the go.",
    stock: 25,
    isFeatured: false,
    badge: "Sale",
    reviews: [
      { user: "Rohan S.", rating: 5, date: "2026-05-14", comment: "Outstanding sound quality and ANC. Fits very securely during runs." }
    ]
  },
  {
    id: "prod-10",
    name: "Aura Glass Charger",
    tagline: "3-in-1 glass and aluminum wireless charging hub",
    price: 8999.00,
    discountPrice: null,
    category: "workspace",
    rating: 4.8,
    reviewsCount: 74,
    images: [
      "https://images.unsplash.com/photo-1622445262465-2481c857535a?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Charges phone, watch, and earbuds simultaneously",
      "Premium tempered glass base with anodized aluminum frame",
      "MagSafe compatible 15W fast wireless charging",
      "Soft glowing LED charging status ring"
    ],
    specifications: {
      "Input": "9V/3A, 12V/2.5A USB-C",
      "Output (Phone)": "15W / 10W / 7.5W / 5W",
      "Output (Watch)": "3W",
      "Output (Earbuds)": "5W",
      "Safety": "Foreign Object Detection, Over-voltage Protection"
    },
    description: "De-clutter your nightstand or desk. The Aura Glass Charger uses premium materials to power your essential everyday devices in style. Featuring high-strength tempered glass and sleek aluminum alignment pillars, it fast-charges your phone, Apple Watch, and AirPods simultaneously without messy cable tangles.",
    stock: 14,
    isFeatured: true,
    badge: "New",
    reviews: [
      { user: "Arjun M.", rating: 5, date: "2026-06-02", comment: "Looks incredible on my oak desk. Fast charging works perfectly with my iPhone." }
    ]
  },
  {
    id: "prod-11",
    name: "Nomad Tech Organizer",
    tagline: "Weather-resistant utility pouch for cables and accessories",
    price: 4999.00,
    discountPrice: 3999.00,
    category: "travel",
    rating: 4.6,
    reviewsCount: 110,
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "Origami-style internal layout pockets",
      "Waterproof recycled 420D nylon shell",
      "Elastic accessory loops and zip security slots",
      "Dual external grab handles for quick access"
    ],
    specifications: {
      "Dimensions": "24 x 15 x 10 cm",
      "Capacity": "2 Liters",
      "Exterior Material": "Recycled 420D Nylon (DWR coated)",
      "Zippers": "YKK Weatherproof",
      "Weight": "250g"
    },
    description: "Say goodbye to cable clutter. The Nomad Tech Organizer opens wide with an origami-style layout, providing easy visibility and neat categorization of chargers, cables, batteries, and memory cards. Housed in a waterproof shell, it keeps your tech safe and dry whether it's in your bag or hand.",
    stock: 35,
    isFeatured: false,
    badge: "Sale",
    reviews: [
      { user: "Neha P.", rating: 4, date: "2026-04-28", comment: "Holds all my adapters and chargers easily. High quality materials." }
    ]
  },
  {
    id: "prod-12",
    name: "Lumina Smart Hub",
    tagline: "Smart home control panel with integrated voice control",
    price: 24999.00,
    discountPrice: null,
    category: "smarthome",
    rating: 4.5,
    reviewsCount: 38,
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80"
    ],
    features: [
      "8-inch HD touch display with automatic dimming",
      "Built-in Zigbee and Thread smart home bridge",
      "Dual high-excursion speakers for music and alerts",
      "Hands-free voice assistant integration"
    ],
    specifications: {
      "Display": "8-inch IPS (1280x800)",
      "Processor": "Quad-Core 2.0GHz",
      "Audio": "Dual 2.0-inch driver stereo speakers",
      "Connectivity": "Wi-Fi 6, Zigbee 3.0, Bluetooth 5.2, Thread",
      "Camera": "5MP camera for home monitoring (with shutter)"
    },
    description: "The central commander for your smart home. The Lumina Smart Hub features an 8-inch high-definition touchscreen to control smart lighting, view camera feeds, adjust thermostats, and stream audio. With an integrated Zigbee/Thread bridge, it links devices together locally, enabling automated routines even without an active internet connection.",
    stock: 9,
    isFeatured: true,
    badge: "New",
    reviews: [
      { user: "Kabir S.", rating: 5, date: "2026-06-09", comment: "Essential for linking all my bulbs and cameras. The local automation is exceptionally fast." }
    ]
  }
];

// Helper to get product categories
const categoriesList = [
  { id: "all", name: "All Products" },
  { id: "audio", name: "Audio" },
  { id: "wearables", name: "Wearables" },
  { id: "smarthome", name: "Smart Home" },
  { id: "workspace", name: "Workspace" },
  { id: "travel", name: "Travel" }
];
