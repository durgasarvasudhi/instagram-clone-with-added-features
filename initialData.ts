import { User, Post, Story, Chat, NotificationItem } from "../types";

// The local user's initial state
export const INITIAL_ME: User = {
  id: "me",
  name: "Sarah Jenkins",
  username: "sarah_travels",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  bio: "Photographer & Adventure Seeker ✈️✨ Exploring the world one shutter speed at a time. Business: info@sarahjenkins.photography 📸",
  website: "sarahjenkins.photography",
  followersCount: 1420,
  followingCount: 480,
  postsCount: 5,
};

// Seed database of over 30 active virtual users covering diverse domains
// Includes similar usernames (john, john_01, john.real) to verify identification system!
export const META_AI_USER: User = {
  id: "u_meta_ai",
  name: "Meta AI",
  username: "meta.ai",
  avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
  bio: "Your intelligent personal AI assistant, powered by Gemini. Ask me anything, explore creative ideas, design custom schedules, or write code! ✨🔮🧠",
  website: "meta.ai",
  followersCount: 18500000,
  followingCount: 1,
  postsCount: 1420,
  isVerified: true
};

export const SEED_USERS: User[] = [
  META_AI_USER,
  {
    id: "u_marco",
    name: "Chef Marco Bruno",
    username: "cozy_bites",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    bio: "Culinary artist & food reviewer. Crafting local, farm-to-table gourmet recipes in Seattle. Let's make every bite count! 👨‍🍳🍕",
    website: "cozy-bites-reviews.com",
    followersCount: 12500,
    followingCount: 320,
    postsCount: 412,
    isVerified: true,
    isFollowing: true,
  },
  {
    id: "u_alex",
    name: "Alex Rivera",
    username: "cyber_architect",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    bio: "Building the next generation of generative AI tools. High-performance computing explorer and mech keyboard artisan. 💻⚙️",
    website: "rivera.dev",
    followersCount: 8400,
    followingCount: 610,
    postsCount: 94,
    isVerified: true,
  },
  {
    id: "u_waffles",
    name: "Waffles the Emperor",
    username: "feline_emperor",
    avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
    bio: "Supreme master of the living room recliner. I sleep 20 hours a day and demand snacks via high pitch vocal loops. 🐾👑",
    website: "waffles-treats.store",
    followersCount: 22000,
    followingCount: 12,
    postsCount: 1530,
    isVerified: true,
  },
  {
    id: "u_elena",
    name: "Elena Rostova",
    username: "mist_and_peaks",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    bio: "High altitudes & foggy alpine passes. Hiking across Norway, Canada, and Patagonia 🏔️🌲. Leave only footprints, take only photos.",
    website: "outdoor-rostova.org",
    followersCount: 45300,
    followingCount: 910,
    postsCount: 261,
    isFollowing: true,
  },
  {
    id: "u_maya",
    name: "Maya Lin",
    username: "canvas_flow",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    bio: "Impressionist abstract oils. Based in Brooklyn. Inspired by rainstorms, harbor sounds, and vintage espresso cups. 🎨🌧️☕",
    website: "mayalin-studio.com",
    followersCount: 39100,
    followingCount: 540,
    postsCount: 184,
    isFollowing: true,
  },
  // Same/Similar usernames block to trigger identifying tag helper requirements
  {
    id: "u_john_1",
    name: "John Miller (Dev)",
    username: "john",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    bio: "Senior DevOps & platform engineer. I write bash scripts that nobody understands. ☕🐳",
    followersCount: 2000,
    followingCount: 400,
    postsCount: 13,
  },
  {
    id: "u_john_2",
    name: "John Miller (Design)",
    username: "john_01",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    bio: "UI Designer exploring minimalism with simple white spaces and black frames. Space Grotesk lover.",
    followersCount: 940,
    followingCount: 880,
    postsCount: 42,
  },
  {
    id: "u_john_3",
    name: "John Miller (Photography)",
    username: "john.real",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    bio: "Wanderer, capturing raw details of city life across night blocks. Sony fanboy. 🎥🌆",
    followersCount: 5400,
    followingCount: 120,
    postsCount: 63,
    isVerified: true,
  },
  // More diverse niche users
  {
    id: "u_lucas",
    name: "Lucas Thorne",
    username: "neon_wanderer",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    bio: "Cyberpunk urban planner and street photographer with neon vibes. Tokyo & Seoul 🌌✨",
    followersCount: 18500,
    followingCount: 380,
    postsCount: 104,
  },
  {
    id: "u_clara",
    name: "Clara Oswald",
    username: "retro_future",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    bio: "Vintage vinyl hunter and mid-century design enthusiast. Analog over digital. 📻🍿",
    followersCount: 3200,
    followingCount: 512,
    postsCount: 19,
  },
  {
    id: "u_liam",
    name: "Liam Fitzpatrick",
    username: "coffee_notes",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    bio: "Professional barista and latte art coach. Chasing the perfect light roast acidity. ☕🍃",
    followersCount: 9800,
    followingCount: 1400,
    postsCount: 78,
  },
  {
    id: "u_sophia",
    name: "Sophia Chen",
    username: "plant_collector",
    avatar: "https://images.unsplash.com/photo-1534751516642-a131ffd10d7f?w=150&auto=format&fit=crop&q=80",
    bio: "Curating a thriving indoor jungle in downtown Seattle. Monstera whisperer 🌿🏡",
    followersCount: 14500,
    followingCount: 920,
    postsCount: 221,
  },
  {
    id: "u_ethan",
    name: "Ethan Wright",
    username: "tempo_run",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    bio: "Marathon paces, technical trail runner, and carbon plate shoe reviewer. 🏃‍♂️💨",
    followersCount: 7600,
    followingCount: 820,
    postsCount: 55,
  },
  {
    id: "u_olivia",
    name: "Olivia Martinez",
    username: "minimal_wardrobe",
    avatar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop&q=80",
    bio: "Capsule wardrobes & high-quality sustainable tailoring. Wear less, dress better. 👗👜",
    followersCount: 64200,
    followingCount: 215,
    postsCount: 430,
    isVerified: true,
  },
  {
    id: "u_noah",
    name: "Noah Becker",
    username: "brutalist_arch",
    avatar: "https://images.unsplash.com/photo-1504257404764-5418b6c5de31?w=150&auto=format&fit=crop&q=80",
    bio: "Architectural documentation of brutalist concrete shadows & massive geometries. 📐🏗️",
    followersCount: 13200,
    followingCount: 440,
    postsCount: 125,
  },
  {
    id: "u_chloe",
    name: "Chloe Dupont",
    username: "parisienne_vibe",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    bio: "Curator of warm mornings, croissants, and gallery walks in Marais, France. 🥖🩰🇫🇷",
    followersCount: 28400,
    followingCount: 610,
    postsCount: 98,
  },
  {
    id: "u_mason",
    name: "Mason Vance",
    username: "woodland_craft",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    bio: "Cabin builds & raw carpentry in Oregon. Hand carved maple cups and forest coffee logs. 🪚☕🌲",
    followersCount: 8900,
    followingCount: 310,
    postsCount: 48,
  },
  {
    id: "u_emma",
    name: "Emma Watson",
    username: "emma_reads",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80",
    bio: "Literary review agent. Discussing vintage paperbacks, philosophy, and rainy afternoon libraries. 📚☕",
    followersCount: 19500,
    followingCount: 800,
    postsCount: 110,
  },
  {
    id: "u_jackson",
    name: "Jackson Cooper",
    username: "surf_shack",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    bio: "Salt water heals everything. Sunset swells in Malibu & Oahu. 🏄‍♂️🤙🇺🇸",
    followersCount: 23100,
    followingCount: 500,
    postsCount: 312,
  },
  {
    id: "u_isabella",
    name: "Isabella Garcia",
    username: "ceramic_pulse",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    bio: "Handmade modern ceramics & functional clay designs. Based in Barcelona. 🏺🎨🇪🇸",
    followersCount: 11400,
    followingCount: 410,
    postsCount: 86,
  },
  {
    id: "u_james",
    name: "James Sterling",
    username: "watch_curator",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    bio: "Vintage mechanical chronographs and restoration logs. Horological arts expert. ⏱️⌚",
    followersCount: 41200,
    followingCount: 110,
    postsCount: 654,
    isVerified: true,
  },
  {
    id: "u_ava",
    name: "Ava Thompson",
    username: "pixel_craft",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    bio: "Indie game assets designer and isometric pixel illustrator. 👾🎮⛩️",
    followersCount: 15400,
    followingCount: 920,
    postsCount: 142,
  },
  {
    id: "u_logan",
    name: "Logan Walker",
    username: "alpine_gear",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    bio: "Testing high tech mountaineering apparel and ultra-light thermal kits. Alpine explorer. 🏔️🎒",
    followersCount: 11900,
    followingCount: 390,
    postsCount: 81,
  },
  {
    id: "u_mia",
    name: "Mia Peterson",
    username: "matcha_ritual",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    bio: "Uji matcha tastings, calming geometric layouts, and quiet morning rituals. 🍵🧘‍♀️🌸",
    followersCount: 8500,
    followingCount: 310,
    postsCount: 43,
  },
  {
    id: "u_benjamin",
    name: "Benjamin Hayes",
    username: "lofi_vibe",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    bio: "Composing low frequency midnight synths and cassette tape loops. 🎹🎧📼",
    followersCount: 22405,
    followingCount: 180,
    postsCount: 112,
  },
  {
    id: "u_lily",
    name: "Lily Nguyen",
    username: "tea_and_papers",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80",
    bio: "Journaling, vintage stationery collection, and rare tea leaves. Based in Kyoto. ✉️🍵🌾",
    followersCount: 16800,
    followingCount: 650,
    postsCount: 198,
  },
  {
    id: "u_samuel",
    name: "Samuel Brooks",
    username: "urban_skate",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    bio: "Concrete blocks, skate deck graphic edits, and underground street culture. 🛹🚧🔥",
    followersCount: 32000,
    followingCount: 154,
    postsCount: 247,
  },
  {
    id: "u_harper",
    name: "Harper Robinson",
    username: "eco_hiker",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    bio: "Trekking deep forests & documenting rare wildflower cycles. Conservation first! 🌸🌲🎒",
    followersCount: 14200,
    followingCount: 850,
    postsCount: 94,
  },
  {
    id: "u_leo",
    name: "Leo Fitzgerald",
    username: "analog_portraits",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=84",
    bio: "35mm analog portraiture. Raw street snapshots. No digital layers or corrections. 🎞️🎭",
    followersCount: 26500,
    followingCount: 420,
    postsCount: 118,
    isVerified: true,
  },
  {
    id: "u_grace",
    name: "Grace Montgomery",
    username: "minimalist_cook",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    bio: "Whole-food organic cookery. Three ingredient meals that feed both sight and appetite. 🥗🌽",
    followersCount: 31200,
    followingCount: 510,
    postsCount: 142,
  }
];

// Highlight Stories list for Profile page view counts
export const METADATA_HIGHLIGHTS = [
  { id: "h1", title: "Japan 🇯🇵", cover: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=150" },
  { id: "h2", title: "Caffeine ☕", cover: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=150" },
  { id: "h3", title: "Star Gaze ✨", cover: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=150" },
  { id: "h4", title: "Presets 💿", cover: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=150" },
  { id: "h5", title: "Foggy Alps 🏔️", cover: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150" }
];

// Seed post items for the infinite scrolling feed
// Features multiple-image carousels inside some posts!
export const SEED_POSTS: Post[] = [
  {
    id: "post_1",
    userId: "u_elena",
    username: "mist_and_peaks",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    caption: "Waking up above the cloud line to watch the sunrise paint the valley below 🌅🏔️ Easily worth the 3:00 AM alarm! Have you ever seen something so peaceful?",
    likes: 3842,
    comments: [
      {
        id: "c1",
        postId: "post_1",
        name: "Chef Marco Bruno",
        username: "cozy_bites",
        userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        text: "Incredible scene! Reminds me of the mountain tea ceremonies in Switzerland! ☕🌄",
        createdAt: "2 hours ago"
      },
      {
        id: "c2",
        postId: "post_1",
        name: "Sarah Jenkins",
        username: "sarah_travels",
        userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        text: "The light in this photo is absolutely divine, Elena! 😭📸 Keep it up!",
        createdAt: "1 hour ago"
      }
    ],
    saves: 247,
    createdAt: "3 hours ago",
    category: "regular"
  },
  {
    id: "post_car_1",
    userId: "u_alex",
    username: "cyber_architect",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&auto=format&fit=crop&q=80",
    caption: "DESIGN STUDY: A sneak peek of the upcoming aluminum mechanical terminal setup we are deploying this week! 🐳💻 Ultra-dense layouts with minimalist wrist rests to maximize kinetic posture.",
    likes: 1840,
    comments: [],
    saves: 412,
    createdAt: "5h ago",
    hasSaved: true,
    category: "educational"
  },
  {
    id: "post_edu_1",
    userId: "u_john_2",
    username: "john_01",
    userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    caption: "DESIGN THEORY: The Golden Rule of 60-30-10 color harmony in layout. 60% dominant hue (often neutrals), 30% structural contrast (secondary elements), and 10% pure semantic accent. This guarantees high-contrast clarity! 📐🖌️💡 #learndesign",
    likes: 912,
    comments: [],
    saves: 384,
    createdAt: "6h ago",
    category: "educational"
  },
  {
    id: "post_2",
    userId: "u_marco",
    username: "cozy_bites",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    caption: "BAKING SECRETS: Homemade country sourdough salmon flatbread! Hydration ratio is set exactly at 78% using dark rye starter. Pro tip: preheat your cast iron to 450°F before dropping the dough! 🍕🥑🍂 #baking",
    likes: 1248,
    comments: [
      {
        id: "c3",
        postId: "post_2",
        name: "Waffles the Emperor",
        username: "feline_emperor",
        userAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
        text: "Salmon is the superior bird. I highly approve of this food curation. 🐾🐟",
        createdAt: "5 hours ago"
      }
    ],
    saves: 95,
    createdAt: "6 hours ago",
    category: "educational"
  },
  {
    id: "post_mov_1",
    userId: "u_clara",
    username: "retro_future",
    userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80",
    caption: "CINEMA CORNER: Analysing the masterfully framed low-key lighting structures of 1940s Film Noir. It isn't just about darkness—it's the exact control of high-contrast key lights to signal moral ambiguity. What is your favorite vintage movie? 🎬🎞️🍿 #retrocinema #noir",
    likes: 1350,
    comments: [],
    saves: 560,
    createdAt: "10h ago",
    category: "movie"
  },
  {
    id: "post_edu_2",
    userId: "u_alex",
    username: "cyber_architect",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=80",
    caption: "CODE EDUCATION: Writing self-healing container scripts with custom POSIX shell traps. Capture SIGTERM and SIGINT events to flush DB transactions before standard Docker kill signals strike! 🐳💻🔒 #programming #clouddev",
    likes: 1245,
    comments: [],
    saves: 610,
    createdAt: "12h ago",
    category: "educational"
  },
  {
    id: "post_mov_2",
    userId: "u_leo",
    username: "analog_portraits",
    userAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=84",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80",
    caption: "CINEPHILE EYE: Symmetric framing setups inspired directly by Wes Anderson's cinematic masterpieces. Imbued with soft peach hues and vintage pastel dreams. Shot on Kodachrome 16mm stock. 🎞️🎥💛 #filmmaking #cinematography",
    likes: 2430,
    comments: [],
    saves: 910,
    createdAt: "Yesterday",
    category: "movie"
  },
  {
    id: "post_3",
    userId: "u_waffles",
    username: "feline_emperor",
    userAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&auto=format&fit=crop&q=80",
    caption: "Posing with my mandatory royal eye squint in direct sunlight. Bow down to your overlord. Snack deliveries must be completed by high noon. 😼👑☀️",
    likes: 15421,
    comments: [
      {
        id: "c4",
        postId: "post_3",
        name: "Alex Rivera",
        username: "cyber_architect",
        userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        text: "All praise Waffles! The true head of my workstation computing cluster. 💻🐈",
        createdAt: "3 hours ago"
      }
    ],
    saves: 6183,
    createdAt: "12 hours ago",
    category: "regular"
  },
  {
    id: "post_mov_3",
    userId: "u_john_3",
    username: "john.real",
    userAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    image: "https://images.unsplash.com/photo-1513829096963-c5bfa608ec39?w=800&auto=format&fit=crop&q=80",
    caption: "CYBERPUNK CINEMA: Visualizing neon cityscapes reflecting on rainy streets. This was designed as a mood board inspired by Blade Runner's color palette friction. High-contrast ambient masterpiece. 🌆🌌🎞️ #cinematics #neonvibes",
    likes: 3105,
    comments: [],
    saves: 1140,
    createdAt: "2 days ago",
    category: "movie"
  },
  {
    id: "post_4",
    userId: "u_maya",
    username: "canvas_flow",
    userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop&q=80",
    caption: "Almost completed with this abstract series! Working with heavier canvas textures and a cooler color palette this season. What emotions does this draw out of you? 🎨🌧️🍃",
    likes: 3105,
    comments: [],
    saves: 480,
    createdAt: "1 day ago",
    category: "regular"
  }
];

// Seed stories (disappearing posts, active on the feed tray)
export const SEED_STORIES: Story[] = [
  {
    id: "story_1",
    userId: "u_marco",
    username: "cozy_bites",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    mediaType: "image",
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80",
    createdAt: "1 hour ago",
  },
  {
    id: "story_2",
    userId: "u_waffles",
    username: "feline_emperor",
    userAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    mediaType: "image",
    url: "https://images.unsplash.com/photo-1501820488136-72669149e0d4?w=500&auto=format&fit=crop&q=80",
    createdAt: "4 hours ago"
  },
  {
    id: "story_3",
    userId: "u_alex",
    username: "cyber_architect",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    mediaType: "image",
    url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=80",
    createdAt: "8 hours ago"
  },
  {
    id: "story_4",
    userId: "u_elena",
    username: "mist_and_peaks",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    mediaType: "image",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=80",
    createdAt: "12 hours ago"
  }
];

// Seed Inbox Conversations
export const SEED_CHATS: Chat[] = [
  {
    id: "chat_meta_ai",
    user: META_AI_USER,
    isOnline: true,
    unread: true,
    messages: [
      {
        id: "m_meta_1",
        chatId: "chat_meta_ai",
        sender: "them",
        text: "Hey Sarah! I'm Meta AI, your direct virtual assistant. I can answer your questions, write creative content, brainstorm ideas, or just check in on how your day is going! What's on your mind? ✨🔮",
        createdAt: "9:00 AM"
      }
    ]
  },
  {
    id: "chat_foodie",
    user: SEED_USERS[1], // Chef Marco
    isOnline: true,
    unread: true,
    messages: [
      {
        id: "m1",
        chatId: "chat_foodie",
        sender: "me",
        text: "Hey Chef Marco! That sourdough avo toast looked so delicious. Did you ever write down the full sourdough hydration recipe?",
        createdAt: "9:30 AM"
      },
      {
        id: "m2",
        chatId: "chat_foodie",
        sender: "them",
        text: "Ciao Sarah! Grazie! Yes, absolutely. It is a 78% hydration dough using standard local Seattle dark rye starter. I will send you a PDF or I can explain it directly here. How is your recipe going?",
        createdAt: "9:35 AM"
      }
    ]
  },
  {
    id: "chat_tech",
    user: SEED_USERS[2], // Alex Rivera
    isOnline: false,
    unread: false,
    messages: [
      {
        id: "m3",
        chatId: "chat_tech",
        sender: "them",
        text: "Hey Sarah. Did you get a chance to look at that camera equipment rig I coded a configuration for? Should make your star-tracking captures 10x faster.",
        createdAt: "Yesterday"
      },
      {
        id: "m4",
        chatId: "chat_tech",
        sender: "me",
        text: "Oh wow, Alex, that looks amazing! I was just looking at the focal lens control script. Code matches perfectly!",
        createdAt: "Yesterday"
      },
      {
        id: "m5",
        chatId: "chat_tech",
        sender: "them",
        text: "Awesome, let know if the focal alignment needs any adjustments!",
        createdAt: "Yesterday"
      }
    ]
  },
  {
    id: "chat_cat",
    user: SEED_USERS[3], // Waffles
    isOnline: true,
    unread: false,
    messages: [
      {
        id: "m6",
        chatId: "chat_cat",
        sender: "me",
        text: "Who is the cutest kitty emperor on earth? Is it you, Waffles?",
        createdAt: "3 days ago"
      },
      {
        id: "m7",
        chatId: "chat_cat",
        sender: "them",
        text: "MEOW. Obviously. That is basic physical fact. I expect a tribute of fresh salmon belly or organic tuna immediately.",
        createdAt: "3 days ago"
      }
    ]
  }
];

// Seed Notifications
export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif_1",
    type: "like",
    user: {
      name: "Chef Marco Bruno",
      username: "cozy_bites",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    postImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&auto=format&fit=crop&q=80",
    createdAt: "4m ago",
    isRead: false
  },
  {
    id: "notif_2",
    type: "comment",
    user: {
      name: "Waffles the Emperor",
      username: "feline_emperor",
      avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80"
    },
    postImage: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=150&auto=format&fit=crop&q=80",
    commentText: "This scenic spot has excellent spots for taking naps. 🐾💤",
    createdAt: "22m ago",
    isRead: false
  },
  {
    id: "notif_3",
    type: "follow",
    user: {
      name: "Maya Lin",
      username: "canvas_flow",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    createdAt: "2h ago",
    isRead: true
  },
  {
    id: "notif_4",
    type: "like",
    user: {
      name: "Alex Rivera",
      username: "cyber_architect",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    postImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    createdAt: "1d ago",
    isRead: true
  }
];
