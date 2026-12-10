export type LifeCategory =
  | "All"
  | "Travel"
  | "Campus & Events"
  | "Interests"
  | "Reflections";

export interface LifeEntry {
  slug: string;
  title: string;
  category: Exclude<LifeCategory, "All">;
  subtitle: string;
  location?: string;
  image: string;
  gallery?: { src: string; alt: string; caption: string }[];
  excerpt: string;
  paragraphs: string[];
}

export interface PhotoJournalItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  group: "Mumbai Trip" | "South India Trip" | "VTOPIA & Activities";
}

export const LIFE_CATEGORIES: LifeCategory[] = [
  "All",
  "Travel",
  "Campus & Events",
  "Interests",
  "Reflections",
];

export const LIFE_ENTRIES: LifeEntry[] = [
  {
    slug: "mumbai-trip",
    title: "Mumbai with Friends — Street murals, sea breeze, and unhurried chaos",
    category: "Travel",
    subtitle: "Exploring the city together away from deadlines",
    location: "Mumbai, Maharashtra",
    image: "/images/life/mumbai-friends.jpg",
    gallery: [
      {
        src: "/images/life/mumbai/mumbai-1.jpeg",
        alt: "Mumbai trip memory 1",
        caption: "Out in Mumbai with the crew.",
      },
      {
        src: "/images/life/mumbai/mumbai-2.jpeg",
        alt: "Mumbai trip memory 2",
        caption: "Exploring the city streets together.",
      },
      {
        src: "/images/life/mumbai/mumbai-3.jpeg",
        alt: "Mumbai trip memory 3",
        caption: "Afternoon stops and candid frames.",
      },
      {
        src: "/images/life/mumbai/mumbai-4.jpeg",
        alt: "Mumbai trip memory 4",
        caption: "Evening energy around the city.",
      },
      {
        src: "/images/life/mumbai-friends.jpg",
        alt: "Varshith and friends outdoors on the Mumbai trip",
        caption: "Morning walk with friends in Mumbai.",
      },
      {
        src: "/images/life/mumbai-mural.jpg",
        alt: "Varshith and friends in front of an ocean mural in Mumbai",
        caption: "In front of a vibrant coastal wall mural.",
      },
    ],
    excerpt:
      "A trip to Mumbai with friends—long walks under winter sun, vibrant street art, and the unmistakable rhythm of a city that never slows down.",
    paragraphs: [
      "Travelling to Mumbai with close friends was the kind of reset you cannot schedule on a calendar. Between early-morning walks through tree-lined avenues and finding unexpected bursts of art—like the sprawling ocean mural we stumbled across—every corner had its own energy.",
      "What made the trip memorable was not ticking off a tourist checklist, but the unhurried conversations in between: sharing street food, navigating local trains, laughing over missed turns, and watching the city shift from golden afternoon light to neon evenings.",
      "Trips like this remind me why stepping away from terminals and notebooks matters—you come back with sharper perspective and stories that have nothing to do with code.",
    ],
  },
  {
    slug: "south-india-trip",
    title: "South India Trip — Coasters, road laughs, and Wonderla",
    category: "Travel",
    subtitle: "Adrenaline, group energy, and southern highways",
    location: "South India",
    image: "/images/life/south-wonderla.jpg",
    gallery: [
      {
        src: "/images/life/south-wonderla.jpg",
        alt: "Varshith and friends on a rollercoaster at Wonderla during the South India trip",
        caption: "Mid-drop at Wonderla with the whole group.",
      },
      {
        src: "/images/life/south/south-1.jpeg",
        alt: "South India trip memory 1",
        caption: "On the road during our South India trip.",
      },
      {
        src: "/images/life/south/south-2.jpeg",
        alt: "South India trip memory 2",
        caption: "Group moments along the southern route.",
      },
    ],
    excerpt:
      "From winding southern roads to screaming our lungs out on Wonderla coasters—pure unfiltered fun with friends.",
    paragraphs: [
      "Our South India trip was equal parts road adventure and pure adrenaline. Spending a full day at Wonderla with friends—strapped into the front rows of coasters, drenched on water rides, and laughing at the mid-drop camera shots—felt like hitting pause on every serious responsibility.",
      "Outside the park, the trip was shaped by long drives, roadside filter coffee stops, and late-night recaps of the day. There is a special kind of clarity that comes from travelling through familiar southern landscapes with people you have known through late-night hackathons and college semesters.",
    ],
  },
  {
    slug: "vtopia-and-other-activities",
    title: "VTOPIA and other activities — Campus fests, clubs, and shared energy",
    category: "Campus & Events",
    subtitle: "Fest nights, technical chapters, and college memories at VIT-AP",
    location: "VIT-AP Campus, Amaravati",
    image: "/images/life/vtopia/vtopia-6.jpeg",
    gallery: [
      { src: "/images/life/vtopia/vtopia-1.jpeg", alt: "VTOPIA and campus activities 1", caption: "VTOPIA campus fest energy." },
      { src: "/images/life/vtopia/vtopia-3.jpeg", alt: "VTOPIA and campus activities 3", caption: "Evening stages and crowd moments." },
      { src: "/images/life/vtopia/vtopia-4.jpeg", alt: "VTOPIA and campus activities 4", caption: "Between events and club stalls." },
      { src: "/images/life/vtopia/vtopia-5.jpeg", alt: "VTOPIA and campus activities 5", caption: "Campus lights after dusk." },
      { src: "/images/life/vtopia/vtopia-6.jpeg", alt: "VTOPIA and campus activities 6", caption: "Capturing moments with the squad." },
      { src: "/images/life/vtopia/vtopia-7.jpeg", alt: "VTOPIA and campus activities 7", caption: "Behind the scenes at campus activities." },
      { src: "/images/life/vtopia/vtopia-8.jpeg", alt: "VTOPIA and campus activities 8", caption: "Festivities across the campus." },
      { src: "/images/life/vtopia/vtopia-9.jpeg", alt: "VTOPIA and campus activities 9", caption: "Late-night laughter and music." },
      { src: "/images/life/vtopia/vtopia-10.jpeg", alt: "VTOPIA and campus activities 10", caption: "Snapshots from VTOPIA." },
      { src: "/images/life/vtopia/vtopia-11.jpeg", alt: "VTOPIA and campus activities 11", caption: "Wrapping up an unforgettable fest." },
    ],
    excerpt:
      "VTOPIA and campus activities at VIT-AP—where technical clubs, cultural nights, and late-evening conversations turn a university into a community.",
    paragraphs: [
      "College life at VIT-AP has never been just lectures and assignments. Between VTOPIA—our annual techno-cultural fest—and active involvement in chapters like Institution of Engineers (India), GeeksforGeeks, and Photon Club, the campus comes alive in ways that no syllabus captures.",
      "VTOPIA is where months of planning turn into packed stages, illuminated walkways, and spontaneous group photos with friends after long days of coordinating events and workshops. You learn how to organise under pressure, collaborate across teams, and still make time to enjoy the music and energy.",
      "Looking back at these frames, it is the people—teammates from hackathons, club peers, and hostel friends—who make every fest and campus activity worth remembering.",
    ],
  },
  {
    slug: "chess",
    title: "Chess — Patience, pattern recognition, and learning from blunders",
    category: "Interests",
    subtitle: "Strategic thinking away from the terminal",
    image: "/images/life/chess.jpg",
    excerpt:
      "Chess rewards calm calculation under pressure and forces an honest post-mortem after every mistake.",
    paragraphs: [
      "What draws me to chess is how unforgiving and clear the feedback loop is. Every move leaves a permanent trace on the board, and most losses come down to rushing a decision when a quiet positional move was needed.",
      "Over time, playing regularly changes how you approach complex problems. You stop looking only for the flashiest tactical shot and start asking what your opponent—or the system—is actually threatening two or three moves ahead. Even in losing positions, staying composed and searching for counterplay teaches resilience.",
      "Reviewing games afterward builds the exact habit I rely on in engineering: look closely at where an assumption broke down, separate luck from sound reasoning, and carry that pattern into the next position.",
    ],
  },
  {
    slug: "coffee",
    title: "Coffee — Quiet mornings and deliberate routines",
    category: "Interests",
    subtitle: "Small rituals before deep work",
    image: "/images/life/coffee.jpg",
    excerpt:
      "A good cup of coffee marks the transition from noise to focused building.",
    paragraphs: [
      "Whether it is a slow morning brew before opening an editor or a mid-afternoon reset while debugging a stubborn pipeline, coffee is my favourite daily anchor.",
      "There is something grounding about taking five unhurried minutes to step back, let the noise settle, and decide what actually matters for the next two hours of work. Good engineering rarely comes from frantic multitasking—it comes from clear, deliberate focus.",
      "On trips with friends, finding a small roadside filter coffee stall or a quiet corner café becomes just as memorable as the destination itself.",
    ],
  },
  {
    slug: "solo-bike-rides",
    title: "Solo bike rides — Open roads and mental clarity",
    category: "Interests",
    subtitle: "Stepping away from screens to reset perspective",
    image: "/images/life/bike-ride.jpg",
    excerpt:
      "Long solo rides are where tangled engineering problems often untangle themselves.",
    paragraphs: [
      "There is something uniquely grounding about heading out on a bike with no notifications and no fixed agenda—just paying attention to the road, the weather, and the rhythm of movement.",
      "When you spend hours staring at architectures, logs, and model evaluations, your thinking narrows around the immediate bug. Out on an open highway or a quiet stretch at dusk, the mind finally has room to breathe and connect ideas from a wider angle.",
      "More often than not, stepping away from the desk for an hour on two wheels brings back a cleaner solution than forcing three more hours at the keyboard.",
    ],
  },
  {
    slug: "nature",
    title: "Nature — Slowing down and noticing detail",
    category: "Interests",
    subtitle: "Landscapes, light, and unhurried observation",
    image: "/images/life/nature.jpg",
    excerpt:
      "Spending time outdoors restores a sense of scale that screens easily flatten.",
    paragraphs: [
      "Being out in open landscapes—watching morning mist lift off green hills, quiet trails, and shifting light—reminds me how much there is to observe beyond code and benchmarks.",
      "Nature operates on patience and compounding, never on artificial urgency. Taking time to walk outdoors without checking a phone sharpens attention and brings a calmer cadence back into everyday work.",
    ],
  },
  {
    slug: "curiosity-and-learning",
    title: "Continuous learning — Building to understand",
    category: "Reflections",
    subtitle: "Why hands-on experimentation beats passive reading",
    image: "/images/life/learning.jpg",
    excerpt:
      "The fastest way I have found to understand an idea in AI or software is to build a small working system around it.",
    paragraphs: [
      "Reading papers and documentation gives you the vocabulary, but building—even a rough prototype—exposes every edge case you did not know existed. Real understanding starts the moment a neat diagram meets messy data, latency limits, or unexpected user inputs.",
      "Whenever a new architecture or concept catches my attention—whether multi-agent orchestration in LangGraph, semantic caching, or hybrid deep learning—I try to turn it into a concrete experiment, document what broke, and keep refining.",
      "That curiosity is what connects everything I work on: treating every project, hackathon, and side exploration as a chance to learn how things really work under the hood.",
    ],
  },
];

export const PHOTO_JOURNAL: PhotoJournalItem[] = [
  // Mumbai Trip (1st zip + initial Mumbai uploads)
  {
    id: "mumbai-1",
    src: "/images/life/mumbai/mumbai-1.jpeg",
    alt: "Mumbai trip photo 1",
    caption: "Out in Mumbai with friends",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  {
    id: "mumbai-2",
    src: "/images/life/mumbai/mumbai-2.jpeg",
    alt: "Mumbai trip photo 2",
    caption: "City streets & afternoon light",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  {
    id: "mumbai-3",
    src: "/images/life/mumbai/mumbai-3.jpeg",
    alt: "Mumbai trip photo 3",
    caption: "Candid moments on the move",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  {
    id: "mumbai-4",
    src: "/images/life/mumbai/mumbai-4.jpeg",
    alt: "Mumbai trip photo 4",
    caption: "Mumbai evenings",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  {
    id: "mumbai-friends",
    src: "/images/life/mumbai-friends.jpg",
    alt: "Varshith and friends outdoors on the Mumbai trip",
    caption: "Morning walk with the crew",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  {
    id: "mumbai-mural",
    src: "/images/life/mumbai-mural.jpg",
    alt: "Varshith and friends in front of an ocean mural",
    caption: "Street art & ocean mural stop",
    location: "Mumbai, Maharashtra",
    group: "Mumbai Trip",
  },
  // South India Trip (2nd zip + Wonderla)
  {
    id: "south-wonderla",
    src: "/images/life/south-wonderla.jpg",
    alt: "Varshith and friends on a Wonderla rollercoaster",
    caption: "Mid-drop at Wonderla",
    location: "South India Trip",
    group: "South India Trip",
  },
  {
    id: "south-1",
    src: "/images/life/south/south-1.jpeg",
    alt: "South India trip photo 1",
    caption: "Along the southern route",
    location: "South India Trip",
    group: "South India Trip",
  },
  {
    id: "south-2",
    src: "/images/life/south/south-2.jpeg",
    alt: "South India trip photo 2",
    caption: "Group memories from the South trip",
    location: "South India Trip",
    group: "South India Trip",
  },
  // VTOPIA and other activities (3rd zip)
  {
    id: "vtopia-1",
    src: "/images/life/vtopia/vtopia-1.jpeg",
    alt: "VTOPIA and campus activities 1",
    caption: "VTOPIA campus fest",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-3",
    src: "/images/life/vtopia/vtopia-3.jpeg",
    alt: "VTOPIA and campus activities 3",
    caption: "Fest stage & crowd",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-4",
    src: "/images/life/vtopia/vtopia-4.jpeg",
    alt: "VTOPIA and campus activities 4",
    caption: "Campus activities & clubs",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-5",
    src: "/images/life/vtopia/vtopia-5.jpeg",
    alt: "VTOPIA and campus activities 5",
    caption: "Campus lights after dusk",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-6",
    src: "/images/life/vtopia/vtopia-6.jpeg",
    alt: "VTOPIA and campus activities 6",
    caption: "Evening memories at VTOPIA",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-7",
    src: "/images/life/vtopia/vtopia-7.jpeg",
    alt: "VTOPIA and campus activities 7",
    caption: "Behind the scenes",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-8",
    src: "/images/life/vtopia/vtopia-8.jpeg",
    alt: "VTOPIA and campus activities 8",
    caption: "Festivities across campus",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-9",
    src: "/images/life/vtopia/vtopia-9.jpeg",
    alt: "VTOPIA and campus activities 9",
    caption: "Late-night music & laughter",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-10",
    src: "/images/life/vtopia/vtopia-10.jpeg",
    alt: "VTOPIA and campus activities 10",
    caption: "VTOPIA snapshots",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
  {
    id: "vtopia-11",
    src: "/images/life/vtopia/vtopia-11.jpeg",
    alt: "VTOPIA and campus activities 11",
    caption: "Closing night memories",
    location: "VIT-AP Campus",
    group: "VTOPIA & Activities",
  },
];
