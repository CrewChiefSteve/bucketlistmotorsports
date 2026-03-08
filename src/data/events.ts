import { MotorsportEvent, EventCategory } from "@/types/events";

export const EVENTS: MotorsportEvent[] = [
  {
    id: "baja-1000",
    slug: "baja-1000",
    name: "Baja 1000",
    tagline: "Conquer the Desert",
    description:
      "The SCORE Baja 1000 is the most prestigious off-road race in the world. Covering over 1,000 miles of the harshest terrain on the Baja Peninsula, this race pushes man and machine to their absolute limits. Join us as a driver navigating treacherous desert trails or as a crew member keeping the team running through day and night. Our comprehensive program includes pre-race training, full safety support, and an authentic race-day experience you'll never forget.",
    shortDescription:
      "Race 1,000 miles through the Baja Peninsula in the world's most legendary off-road event.",
    category: "off-road",
    location: { venue: "Baja California Peninsula", city: "Ensenada", state: "Baja California", country: "Mexico" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ruth1.jpg",
    experienceLevel: "intermediate",
    duration: "7 days",
    seasonalAvailability: "November",
    opportunities: [
      {
        type: "driver",
        title: "Co-Driver Experience",
        description: "Ride alongside a veteran Baja racer through 1,000 miles of desert terrain. You'll take the wheel for designated sections with full radio support.",
        requirements: ["Valid driver's license", "Basic off-road experience", "Good physical fitness"],
      },
      {
        type: "crew",
        title: "Chase Crew Member",
        description: "Join the pit crew and chase team. Handle tire changes, fueling, navigation support, and vehicle repairs at remote desert checkpoints.",
        requirements: ["Physical fitness", "Mechanical aptitude helpful", "Ability to work long hours"],
      },
    ],
    inclusions: [
      { title: "Pre-Race Training", description: "2 days of off-road driving and crew training", icon: "GraduationCap" },
      { title: "All Equipment", description: "Safety gear, communications, tools provided", icon: "Wrench" },
      { title: "Accommodations", description: "Hotel and basecamp lodging for the full duration", icon: "Home" },
      { title: "Support Vehicle", description: "Fully equipped chase truck and support team", icon: "Truck" },
    ],
    highlights: [
      "1,000+ miles through the Baja Peninsula",
      "Professional safety and support team",
      "Pre-race driver and crew training",
      "Authentic race-day experience",
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "isle-of-man-tt",
    slug: "isle-of-man-tt",
    name: "Isle of Man TT",
    tagline: "The Mountain Course Awaits",
    description:
      "The Isle of Man TT is the most dangerous and exhilarating motorcycle road race on Earth. Racing on closed public roads at speeds exceeding 200mph through villages, over mountains, and along cliff edges, this is motorsport in its purest and most raw form. Experience the legendary Mountain Course as a sidecar passenger or support the racing teams as a crew member during race week on this incredible island.",
    shortDescription:
      "Experience the world's most legendary motorcycle road race on the Isle of Man's iconic Mountain Course.",
    category: "road-course",
    location: { venue: "Snaefell Mountain Course", city: "Douglas", country: "Isle of Man" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ta1.jpg",
    experienceLevel: "advanced",
    duration: "10 days",
    seasonalAvailability: "May - June",
    opportunities: [
      {
        type: "driver",
        title: "Sidecar Passenger Experience",
        description: "Experience the Mountain Course as a sidecar passenger with an experienced TT competitor. Feel every corner, jump, and straightaway of the 37.73-mile circuit.",
        requirements: ["Good physical fitness", "Motorcycle experience preferred", "Minimum age 18"],
      },
      {
        type: "crew",
        title: "Race Week Support Crew",
        description: "Work alongside professional racing teams during TT race week. Assist with bike preparation, pit stops, and paddock operations.",
        requirements: ["Motorcycle mechanical knowledge", "Ability to work in fast-paced environment"],
      },
    ],
    inclusions: [
      { title: "Course Familiarization", description: "Guided tours of the Mountain Course", icon: "Map" },
      { title: "Paddock Access", description: "Full paddock and pit lane access during race week", icon: "Ticket" },
      { title: "Accommodations", description: "Lodging on the island for the duration", icon: "Home" },
      { title: "Safety Briefing", description: "Comprehensive safety and course briefing", icon: "ShieldCheck" },
    ],
    highlights: [
      "37.73-mile Mountain Course",
      "Full race week paddock access",
      "Guided course tours and history",
      "One of the oldest motorsport events in the world",
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "le-mans-24h",
    slug: "le-mans-24h",
    name: "Le Mans 24 Hours",
    tagline: "24 Hours of Glory",
    description:
      "The 24 Hours of Le Mans is the pinnacle of endurance racing. Held on the Circuit de la Sarthe in France since 1923, this race defines automotive excellence. Prototype and GT cars battle through day, night, and dawn in the ultimate test of speed and reliability. Join a support team or experience track time on this legendary circuit in preparation for the main event.",
    shortDescription:
      "Join the world's most prestigious endurance race at the legendary Circuit de la Sarthe in France.",
    category: "endurance",
    location: { venue: "Circuit de la Sarthe", city: "Le Mans", country: "France" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/p935/po24.jpg",
    experienceLevel: "advanced",
    duration: "8 days",
    seasonalAvailability: "June",
    opportunities: [
      {
        type: "driver",
        title: "Le Mans Track Experience",
        description: "Drive the full Circuit de la Sarthe during exclusive track sessions. Experience the Mulsanne Straight, Porsche Curves, and Indianapolis corner.",
        requirements: ["Racing license (National or higher)", "Track day experience", "Good physical fitness"],
      },
      {
        type: "crew",
        title: "Endurance Team Support",
        description: "Join a racing team's support crew for the full 24-hour race. Experience pit stops, driver changes, night stints, and the dawn battle firsthand.",
        requirements: ["Automotive mechanical experience", "Ability to work 24+ hour shifts", "Team player"],
      },
    ],
    inclusions: [
      { title: "Track Sessions", description: "Multiple driving sessions on the full circuit", icon: "Timer" },
      { title: "Team Integration", description: "Embedded with a professional racing team", icon: "Users" },
      { title: "Hospitality", description: "VIP hospitality and accommodations in Le Mans", icon: "Home" },
      { title: "Expert Coaching", description: "Professional driving instruction and coaching", icon: "GraduationCap" },
    ],
    highlights: [
      "Drive the legendary Circuit de la Sarthe",
      "Experience a full 24-hour endurance race",
      "VIP access and hospitality",
      "100+ years of racing heritage",
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "nascar-experience",
    slug: "nascar-experience",
    name: "NASCAR Experience",
    tagline: "On Track & Over the Wall",
    description:
      "Get behind the wheel of a full-size NASCAR stock car or go over the wall as a pit crew member at iconic oval tracks. Our NASCAR program gives you the complete experience — from driving at speeds over 160mph on banked superspeedways to executing 12-second pit stops under race pressure. This is as close to the real thing as you can get without a NASCAR license.",
    shortDescription:
      "Drive a NASCAR stock car at 160mph or go over the wall as a pit crew member at legendary oval tracks.",
    category: "oval",
    location: { venue: "Various NASCAR Tracks", city: "Charlotte", state: "NC", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/nas/n1.jpg",
    experienceLevel: "beginner",
    duration: "3 days",
    seasonalAvailability: "Year-round",
    opportunities: [
      {
        type: "driver",
        title: "Stock Car Driving",
        description: "Drive a genuine NASCAR stock car on a superspeedway. Start with instruction laps and build up to full-speed runs on banked oval tracks.",
        requirements: ["Valid driver's license", "Minimum age 18", "No prior experience needed"],
      },
      {
        type: "crew",
        title: "Over the Wall Experience",
        description: "Train as a pit crew member — tire changing, fueling, jack work. Compete in timed pit stop competitions with a full crew.",
        requirements: ["Good physical fitness", "Ability to lift 75lbs", "Team-oriented"],
      },
    ],
    inclusions: [
      { title: "Driving Instruction", description: "Professional NASCAR driver coaching", icon: "GraduationCap" },
      { title: "Full Equipment", description: "Fire suit, helmet, HANS device provided", icon: "ShieldCheck" },
      { title: "Pit Crew Training", description: "Professional pit crew coach and equipment", icon: "Wrench" },
      { title: "Video Package", description: "In-car camera footage of your session", icon: "Video" },
    ],
    highlights: [
      "Drive a real NASCAR stock car",
      "Pit crew training with pro coaches",
      "Iconic superspeedway tracks",
      "No experience required to start",
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "indycar-experience",
    slug: "indycar-experience",
    name: "IndyCar Experience",
    tagline: "Open Wheel, Open Throttle",
    description:
      "Experience the raw speed of open-wheel racing with our IndyCar program. From the iconic Indianapolis Motor Speedway to road and street courses across America, you'll get behind the wheel of single-seater race cars and feel forces that only a handful of people on Earth have experienced. Our graduated program takes you from formula cars to full IndyCar-spec machines.",
    shortDescription:
      "Experience open-wheel racing at iconic circuits including the Indianapolis Motor Speedway.",
    category: "oval",
    location: { venue: "Indianapolis Motor Speedway", city: "Indianapolis", state: "IN", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/indy1.jpg",
    experienceLevel: "intermediate",
    duration: "4 days",
    seasonalAvailability: "March - October",
    opportunities: [
      {
        type: "driver",
        title: "Open Wheel Track Experience",
        description: "Graduate through formula cars to IndyCar-spec machines on legendary circuits. Experience downforce, ground effects, and open-wheel precision.",
        requirements: ["Valid driver's license", "Some track day experience recommended", "Good physical fitness"],
      },
      {
        type: "crew",
        title: "IndyCar Team Crew",
        description: "Work with an IndyCar support team handling car setup, tire management, and pit operations during test and race events.",
        requirements: ["Automotive knowledge", "Physical fitness", "Detail-oriented"],
      },
    ],
    inclusions: [
      { title: "Progressive Training", description: "Start in formula cars, build to IndyCar-spec", icon: "TrendingUp" },
      { title: "Professional Coaching", description: "One-on-one instruction from pro drivers", icon: "GraduationCap" },
      { title: "Safety Equipment", description: "Complete racing safety gear provided", icon: "ShieldCheck" },
      { title: "Data Analysis", description: "Professional telemetry review sessions", icon: "BarChart3" },
    ],
    highlights: [
      "Drive at the Indianapolis Motor Speedway",
      "Progressive open-wheel training program",
      "Professional data and telemetry review",
      "Experience true open-wheel downforce",
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "daytona-24h",
    slug: "daytona-24h",
    name: "24 Hours of Daytona",
    tagline: "Where Legends Race",
    description:
      "The Rolex 24 at Daytona kicks off the global endurance racing calendar every January. On the legendary Daytona International Speedway's road course — combining the high-banked oval with an infield section — teams battle for 24 hours straight. Join a support crew during the race or experience track time on this iconic circuit during our exclusive sessions.",
    shortDescription:
      "Experience 24-hour endurance racing at the legendary Daytona International Speedway.",
    category: "endurance",
    location: { venue: "Daytona International Speedway", city: "Daytona Beach", state: "FL", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/sp1.jpg",
    experienceLevel: "intermediate",
    duration: "5 days",
    seasonalAvailability: "January",
    opportunities: [
      {
        type: "driver",
        title: "Daytona Track Experience",
        description: "Drive the full Daytona road course including the legendary high-banked oval section. Multiple sessions with increasing speed and confidence.",
        requirements: ["Valid driver's license", "Track day experience recommended", "Physical fitness"],
      },
      {
        type: "crew",
        title: "24-Hour Support Crew",
        description: "Join a team's support operations during the full 24-hour race. Handle logistics, pit support, and team coordination through day and night.",
        requirements: ["Endurance and stamina", "Mechanical skills helpful", "Team oriented"],
      },
    ],
    inclusions: [
      { title: "Track Access", description: "Multiple sessions on the full road course", icon: "Timer" },
      { title: "Race Day Access", description: "Pit and paddock access during the 24-hour race", icon: "Ticket" },
      { title: "Accommodations", description: "Lodging near the speedway", icon: "Home" },
      { title: "Race Team Embed", description: "Integrated with a competing team", icon: "Users" },
    ],
    highlights: [
      "Drive the legendary Daytona road course",
      "Experience a full 24-hour race from the pits",
      "Banked oval and infield road course combination",
      "Season-opening endurance classic",
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "big-bend-road-race",
    slug: "big-bend-road-race",
    name: "Big Bend Road Race",
    tagline: "Texas Hill Country Thunder",
    description:
      "The Big Bend Open Road Race transforms a stretch of West Texas highway into one of America's most unique racing events. With speeds exceeding 160mph on open public highways through stunning desert landscapes, this is road racing at its most American. Our program includes vehicle preparation, speed training, and full race-day support on this unforgettable stretch of highway.",
    shortDescription:
      "Race on open Texas highways at speeds over 160mph through stunning Big Bend country.",
    category: "road-course",
    location: { venue: "US-385 Highway", city: "Fort Stockton", state: "TX", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ta5.jpg",
    experienceLevel: "intermediate",
    duration: "4 days",
    seasonalAvailability: "April",
    opportunities: [
      {
        type: "driver",
        title: "Open Road Racer",
        description: "Race on a closed section of US highway through the Big Bend region. Set target speeds and compete in speed classes with full safety support.",
        requirements: ["Valid driver's license", "High-performance driving experience", "Own vehicle or rental available"],
      },
      {
        type: "crew",
        title: "Course Support Crew",
        description: "Help manage course safety, timing, and vehicle support along the race route.",
        requirements: ["Ability to work outdoors in desert conditions", "Communications skills"],
      },
    ],
    inclusions: [
      { title: "Vehicle Inspection", description: "Full safety inspection and preparation assistance", icon: "ClipboardCheck" },
      { title: "Speed Training", description: "High-speed driving instruction and coaching", icon: "GraduationCap" },
      { title: "Race Entry", description: "Full event registration and timing", icon: "Flag" },
      { title: "Support Team", description: "Chase vehicle and roadside support", icon: "Truck" },
    ],
    highlights: [
      "Race on closed public highways",
      "Speeds exceeding 160mph",
      "Stunning West Texas scenery",
      "Unique American racing tradition",
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "land-speed-200mph-club",
    slug: "land-speed-200mph-club",
    name: "Land Speed 200mph Club",
    tagline: "Join the 200mph Club",
    description:
      "At the Bonneville Salt Flats in Utah, speed has no limits. The vast white expanse stretches to the horizon — a natural speedway where records have been broken for over a century. Our Land Speed program puts you in a purpose-built vehicle designed to break the 200mph barrier. Join the exclusive 200mph Club and earn your place in land speed racing history.",
    shortDescription:
      "Break the 200mph barrier at the legendary Bonneville Salt Flats and join an exclusive club.",
    category: "land-speed",
    location: { venue: "Bonneville Salt Flats", city: "Wendover", state: "UT", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/landspeed1.jpg",
    experienceLevel: "intermediate",
    duration: "5 days",
    seasonalAvailability: "August - September",
    opportunities: [
      {
        type: "driver",
        title: "200mph Club Attempt",
        description: "Drive a purpose-built land speed vehicle on the Bonneville Salt Flats. Progressive speed runs building to a 200mph+ record attempt.",
        requirements: ["Valid driver's license", "Pass medical examination", "Complete safety training"],
      },
      {
        type: "crew",
        title: "Salt Flats Support Team",
        description: "Work as part of the ground crew preparing vehicles, managing the course, and supporting record attempts on the salt flats.",
        requirements: ["Mechanical aptitude", "Ability to work in extreme heat", "Physical fitness"],
      },
    ],
    inclusions: [
      { title: "Vehicle & Equipment", description: "Purpose-built land speed vehicle provided", icon: "Gauge" },
      { title: "Speed Training", description: "Progressive speed buildup with coaching", icon: "TrendingUp" },
      { title: "Safety Systems", description: "Full fire suit, parachute systems, safety crew", icon: "ShieldCheck" },
      { title: "Timing & Records", description: "Official timing and record certification", icon: "Timer" },
    ],
    highlights: [
      "Attempt to join the exclusive 200mph Club",
      "Purpose-built land speed vehicle",
      "Legendary Bonneville Salt Flats",
      "Official timing and record certification",
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "vintage-nascar",
    slug: "vintage-nascar",
    name: "Vintage NASCAR",
    tagline: "Race Like They Used To",
    description:
      "Step back in time and experience NASCAR the way it was meant to be — raw, loud, and full of character. Our Vintage NASCAR program puts you behind the wheel of authentic classic stock cars from NASCAR's golden era. Race on short tracks and historic speedways in cars that defined American motorsport. No electronics, no power steering, just pure driving.",
    shortDescription:
      "Drive authentic classic NASCAR stock cars from the golden era of American stock car racing.",
    category: "vintage",
    location: { venue: "Various Historic Speedways", city: "Various", state: "SE USA", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/vintage/v103.jpg",
    experienceLevel: "intermediate",
    duration: "3 days",
    seasonalAvailability: "Year-round",
    opportunities: [
      {
        type: "driver",
        title: "Vintage Stock Car Driver",
        description: "Drive authentic vintage NASCAR stock cars on classic short tracks and speedways. Experience raw, unassisted driving from NASCAR's golden age.",
        requirements: ["Valid driver's license", "Some track experience recommended", "Appreciation for history"],
      },
      {
        type: "crew",
        title: "Vintage Race Crew",
        description: "Work on classic race cars with period-correct tools and techniques. Learn the art of keeping vintage race machines competitive.",
        requirements: ["Mechanical interest", "Willingness to learn classic car maintenance"],
      },
    ],
    inclusions: [
      { title: "Vintage Race Car", description: "Authentic vintage NASCAR stock car provided", icon: "Car" },
      { title: "Historic Track Access", description: "Sessions on classic short tracks and speedways", icon: "Map" },
      { title: "Driving Coaching", description: "Learn vintage car driving techniques", icon: "GraduationCap" },
      { title: "Race Day Entry", description: "Compete in a vintage race event", icon: "Flag" },
    ],
    highlights: [
      "Drive authentic vintage NASCAR stock cars",
      "Race on historic short tracks",
      "No electronics — pure driving skill",
      "NASCAR heritage and history",
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "short-track-racing",
    slug: "short-track-racing",
    name: "Short Track Racing",
    tagline: "Where Legends Start",
    description:
      "Every racing legend started on a short track. Our Short Track Racing program gets you into a real race car on bullrings and quarter-mile ovals where the racing is close, the competition is fierce, and the fun is off the charts. Perfect for beginners and experienced drivers alike — this is grassroots racing at its absolute finest.",
    shortDescription:
      "Experience grassroots American short track racing — close competition on bullrings and local ovals.",
    category: "short-track",
    location: { venue: "Various Short Tracks", city: "Various", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ss1.jpg",
    experienceLevel: "beginner",
    duration: "2 days",
    seasonalAvailability: "Year-round",
    opportunities: [
      {
        type: "driver",
        title: "Short Track Racer",
        description: "Get behind the wheel of a stock car on a short oval track. Learn racecraft, car control, and wheel-to-wheel racing in a controlled environment.",
        requirements: ["Valid driver's license", "Minimum age 16 with parental consent", "No experience needed"],
      },
      {
        type: "crew",
        title: "Pit Crew Experience",
        description: "Join a short track racing team's pit crew. Handle tire changes, adjustments, and race-day strategy on a real race team.",
        requirements: ["Basic mechanical interest", "Physical fitness", "Team player"],
      },
    ],
    inclusions: [
      { title: "Race Car & Equipment", description: "Full stock car and safety equipment provided", icon: "Car" },
      { title: "Racing School", description: "Comprehensive driving instruction", icon: "GraduationCap" },
      { title: "Race Entry", description: "Compete in an actual race event", icon: "Flag" },
      { title: "Crew Training", description: "Pit crew skills and race-day operations", icon: "Wrench" },
    ],
    highlights: [
      "No experience necessary",
      "Race in an actual competitive event",
      "Grassroots racing at its best",
      "Most affordable entry point to racing",
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "road-racing-experience",
    slug: "road-racing-experience",
    name: "Road Racing",
    tagline: "Master Every Corner",
    description:
      "Road racing is the ultimate test of a complete driver. Our Road Racing program takes you to some of America's best road courses — think Road Atlanta, Laguna Seca, and Road America — where you'll learn the art of braking zones, apexes, and racing lines. With professional coaching and graduated seat time, you'll develop real racecraft on world-class circuits.",
    shortDescription:
      "Master the art of road racing at America's premier circuits with professional coaching.",
    category: "road-course",
    location: { venue: "Various Road Courses", city: "Various", country: "USA" },
    image: "https://s3.amazonaws.com/crewchiefsteve.com/pics/piccio1.jpg",
    experienceLevel: "beginner",
    duration: "3 days",
    seasonalAvailability: "Year-round",
    opportunities: [
      {
        type: "driver",
        title: "Road Racing Driver",
        description: "Learn road racing fundamentals on world-class circuits. Progressive instruction from classroom to hot laps to wheel-to-wheel competition.",
        requirements: ["Valid driver's license", "Minimum age 18", "No prior experience required"],
      },
      {
        type: "crew",
        title: "Road Race Team Crew",
        description: "Support a road racing team with car preparation, pit operations, and race-day logistics at premier circuits.",
        requirements: ["Automotive interest", "Physical fitness", "Attention to detail"],
      },
    ],
    inclusions: [
      { title: "Classroom Instruction", description: "Racing theory, techniques, and safety", icon: "GraduationCap" },
      { title: "Track Time", description: "Multiple on-track sessions with coaching", icon: "Timer" },
      { title: "Race Car", description: "Prepared race car provided for all sessions", icon: "Car" },
      { title: "Data Review", description: "Video and telemetry analysis sessions", icon: "BarChart3" },
    ],
    highlights: [
      "Premier road courses across America",
      "Progressive training program",
      "Professional coaching and data analysis",
      "Suitable for complete beginners",
    ],
    isFeatured: false,
    isActive: true,
  },
];

export function getEventBySlug(slug: string): MotorsportEvent | undefined {
  return EVENTS.find((e) => e.slug === slug);
}

export function getFeaturedEvents(): MotorsportEvent[] {
  return EVENTS.filter((e) => e.isFeatured && e.isActive);
}

export function getEventsByCategory(category: EventCategory): MotorsportEvent[] {
  return EVENTS.filter((e) => e.category === category && e.isActive);
}

export function getAllActiveSlugs(): string[] {
  return EVENTS.filter((e) => e.isActive).map((e) => e.slug);
}
