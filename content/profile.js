// Every word and photo on the site comes from this file. Edit here.
export const profile = {
  name: "Vedant Patil",
  first: "Vedant",
  role: "Operations & coordination",
  location: "Kalyan, Mumbai",
  linkedin: "https://www.linkedin.com/in/vedant-patil-b8b638405",
  instagram: "https://www.instagram.com/vedantt_268",
  email: "vedantpatil892@gmail.com",
  phone: "+91 83569 21668",
  phoneHref: "tel:+918356921668",
  availability: "Available for work",
  availabilityNote: "Operations roles",
  photo: "/images/me-portrait.jpg",
  resume: "/Vedant-Patil-Resume.pdf",
  intro:
    "I keep plans, people and suppliers moving, and sort out problems as they come.",
};

export const stats = [
  { value: "24–26", label: "health and wellness events coordinated at Ace Blend" },
  { value: "7", label: "event roles since March 2024" },
  { value: "8.01", label: "B.Com CGPA, with 9.5 in the final semester" },
];

export const events = [
  "Lollapalooza India", "Rolling Loud India", "Sunburn × Marshmello",
  "Swarathma India Tour", "Imagicaaworld", "Wilson College Festival", "Ace Blend",
];

export const experience = [
  { when: "Aug – Oct 2026", id: "ace", stat: "24–26", statNote: "health and wellness events coordinated", tags: ['Coordination', 'Vendors', 'Inventory'], role: "Events Coordination Intern", org: "Ace Blend", event: "Health & wellness events", image: "/images/stage.jpg",
    points: ["Coordinated end-to-end execution across 24–26 health and wellness events", "Managed venue setup logistics, inventory flow and vendor communications", "Handled live stakeholder communication and on-ground participant operations"] },
  { when: "Jan 2026", id: "lolla", stat: "Jan 2026", statNote: "cashless payment operations", tags: ['Payments', 'Operations', 'Live support'], role: "Operations Associate", org: "AtomX Corporation", event: "Lollapalooza", image: "/images/crowd.jpg",
    points: ["Managed cashless payment operations in a high-footfall live environment", "Kept transactions flowing and handled issues in real time", "Supported operational coordination during the show"] },
  { when: "Nov 2025 – Jan 2026", id: "wilson", stat: "3 months", statNote: "leading the technical department", tags: ['Sound', 'Lighting', 'Leadership'], role: "Head, Technical Department", org: "Wilson College", event: "College festival", image: "/images/lights.jpg",
    points: ["Led technical planning and execution for the festival", "Managed sound, lighting, vendor coordination and logistics", "Supervised student teams on the ground"] },
  { when: "Nov 2025", id: "rolling", stat: "Nov 2025", statNote: "venue branding, volunteer", tags: ['Branding', 'Workforce', 'Setup'], role: "Event Branding Coordinator (volunteer)", org: "District", event: "Rolling Loud India", image: "/images/stage.jpg",
    points: ["Coordinated venue branding and setup", "Managed workforce allocation and execution tasks", "Got the branding work finished on time"] },
  { when: "Nov 2024", id: "imagica", stat: "Nov 2024", statNote: "intercollegiate event, volunteer", tags: ['Participant flow', 'Volunteers'], role: "Event Coordination (volunteer)", org: "Imagicaaworld Entertainment", event: "Intercollegiate event", image: "/images/lights.jpg",
    points: ["Managed event execution and participant flow", "Coordinated volunteers and kept operations smooth"] },
  { when: "May 2024", id: "swarathma", stat: "May 2024", statNote: "live concert internship", tags: ['Backstage', 'Artists', 'Crew'], role: "Event Intern", org: "Swarathma India Tour", event: "Mumbai show", image: "/images/stage.jpg",
    points: ["Assisted with live concert setup and backstage coordination", "Supported artist and crew communication during the show"] },
  { when: "Mar 2024", id: "sunburn", stat: "Mar 2024", statNote: "merchandise coordination", tags: ['Merchandise', 'Inventory', 'Sales'], role: "Merchandise Coordinator", org: "Sunburn", event: "Marshmello concert", image: "/images/crowd.jpg",
    points: ["Managed merchandise operations at a large music festival", "Supervised the volunteer team and inventory flow", "Handled customers and sales"] },
];

export const strengths = [
  { id: "planning", title: "Planning and operations",
    summary: "Turning a goal into a schedule people can follow.",
    items: ["Production planning workflows", "Scheduling", "Process coordination", "Documentation"] },
  { id: "communication", title: "Communication",
    summary: "Clear updates to the people who need them.",
    items: ["Stakeholder communication", "Clear briefing", "Cross-team coordination", "Customer service"] },
  { id: "suppliers", title: "Supplier and partner management",
    summary: "Working relationships that deliver what was agreed.",
    items: ["Vendor coordination", "Commercial discussions", "Partner relationships", "Delivery follow-up"] },
  { id: "leadership", title: "Team leadership",
    summary: "Giving people clear ownership and backing them up.",
    items: ["Leading teams", "Task allocation", "Supervision", "Meeting deadlines"] },
  { id: "problem-solving", title: "Problem solving",
    summary: "Staying calm and finding a practical fix.",
    items: ["Real-time issue resolution", "Working under pressure", "Prioritising", "Adapting to change"] },
];

export const education = [
  { when: "2023 – 2026", what: "B.Com", where: "Wilson College, Mumbai", score: "CGPA 8.01" },
  { when: "HSC", what: "Commerce", where: "B.K. Birla College, Kalyan", score: "82%" },
  { when: "SSC", what: "School", where: "SMT K.C. Gandhi English High School", score: "82%" },
];

export const project = {
  title: "Production Planning Project",
  org: "RK Global (NEP credit project), 2025",
  points: ["Worked on production planning workflows in an academic-industry credit program", "Supported scheduling, coordination and operational planning", "Assisted with documentation and structured workflow execution"],
};

export const skills = ["Operations", "Team Leadership", "Logistics Management", "Vendor Coordination", "Communication", "Problem Solving"];

export const faqs = [
  { q: "What kind of work are you looking for?", a: "Roles in operations, coordination, vendor management and logistics." },
  { q: "Where have you done this before?", a: "At Ace Blend, AtomX Corporation and Wilson College, among others. The work page has the projects." },
  { q: "Can you lead a team?", a: "Yes. I headed the technical department for the Wilson College festival and have supervised volunteer teams." },
  { q: "Where are you based?", a: "Kalyan, in the Mumbai region." },
];

export const statement = ["Good operations mostly go unnoticed.", "I make sure they run well."];

export const intro3 = [
  { title: "What I do", text: "Planning, vendor coordination, inventory, logistics, team leadership and solving problems as they come." },
  { title: "Where it fits", text: "Teams that need someone dependable in operations, coordination and logistics." },
  { title: "What you get", text: "Someone who turns up prepared, tells you early when something is off and finishes the job." },
];

export const nav = [["Work", "/work"], ["About", "/about"], ["Contact", "/contact"]];

// "Selected work": one card per entry. Each opens /work/<slug> and lists its projects.
const byId = (id) => experience.find((e) => e.id === id);
const fromRole = (id) => {
  const e = byId(id);
  return { name: e.event, meta: `${e.role}, ${e.org} · ${e.when}`, points: e.points, image: e.image };
};
const ace = byId("ace");

export const work = [
  {
    slug: "ace-blend", logo: "/images/ace-blend-logo.png", kind: "Internship", title: "Ace Blend", role: "Events Coordination Intern", when: ace.when,
    summary: "End-to-end coordination of health and wellness events: venue setup, inventory, vendors and participants.",
    tags: ace.tags, stat: "24–26", statNote: "events coordinated", image: "/images/crowd.jpg", points: ace.points,
    // Listed by name only, under the projects.
    more: ["Pinq Polka × Run Nexis Run Club", "Bombay Running", "Zhor Running", "Rhythm and Flow", "Hyrox Gujarat", "Gym Girls Club", "Padel Park India", "Chakra, Raipur", "Roar Games, Mumbai", "Pickle For All", "Mousetrapped"],
    // Replace these with the real projects: name, meta, points and a photo from public/images.
    projects: [{
      name: "The Sanctum Circuit",
      meta: "Ace Blend × Sanctum, House of Wellness",
      feature: true,
      image: "/images/sanctum-circuit.jpg",
      alt: "Mint and white striped backdrop reading The Sanctum Circuit, with mats, dumbbells and a kettlebell on the studio floor",
      lead: "A fitness circuit by Ace Blend, made for influencers, where the brand was something to experience and not just post about.",
      story: [
        "Ace Blend brought creators together at Sanctum, House of Wellness for The Sanctum Circuit. The studio became the venue: warm wooden floors, soft shelf lighting and a mint-and-white striped backdrop carrying the Sanctum and Ace Blend names side by side, with The Skin Diet Company alongside.",
        "Mats rolled out, dumbbells and kettlebells in place, the floor was set for guests to train, meet and create in one room. My work was the part that lets an event like this feel effortless: getting the space ready, keeping things moving and looking after the people in it.",
      ],
      points: ["Venue setup and floor layout", "Inventory flow and vendor communication", "Coordinating influencers and participants on the day", "Live stakeholder communication"],
      tags: ["Influencer event", "Fitness circuit", "Brand experience", "Wellness"],
    }, {
      name: "Biohacker Fuel",
      meta: "Ace Blend · In-store drink counter",
      feature: true,
      video: "/videos/biohacker-fuel.mp4",
      image: "/videos/biohacker-fuel-poster.jpg",
      alt: "A pink Ace Blend Biohacker Fuel drink on a store counter beside its menu card, while it is being filmed",
      lead: "Ace Blend's nutrition, poured into something you can pick up, taste and want to film.",
      story: [
        "For this one, the counter did the talking. A pink Biohacker Fuel, sweet and fiery at 297 kcal, stood in front of its own menu card headed What You're Drinking, so shoppers knew exactly what was in their cup.",
        "Behind it sat the range: Creatine Monohydrate, Pure Flex and more, turning a quick drink into a proper introduction to the brand. With the camera rolling up close, every detail had to be ready to be seen.",
      ],
      points: ["Counter and product display setup", "Inventory flow", "Vendor and stakeholder communication", "Looking after people at the counter"],
      tags: ["In-store activation", "Product sampling", "Content shoot", "Wellness"],
    }, {
      name: "Surya Spiti Marathon",
      meta: "Ace Blend × Fitizen India · Spiti Valley, Himachal Pradesh",
      feature: true,
      image: "/images/spiti-start.jpg",
      alt: "Runners leaving the start arch of the Spiti Marathon 2024, an Indian Army initiative, with mountains behind",
      lead: "A high-altitude marathon in Spiti Valley, organised by Fitizen India with the Indian Army, drawing pro runners from around the world and 6,000+ participants.",
      story: [
        "I was the sole point of collaboration with Fitizen India on this one, and handled it from start to finish.",
        "That meant product logistics and the purpose behind the event, commercial discussions including those with monopoly brands, and then delivery: getting deliverables out and bringing back the footage, data and leads.",
      ],
      points: ["Product logistics", "Event concept and objective", "Commercials and brand negotiations", "Deliverables fulfilment", "Event footage, data and lead collection"],
      tags: ["Marathon", "High altitude", "Brand partnership", "Indian Army initiative"],
      gallery: [
        { src: "/images/spiti-finishers.jpg", alt: "Runners with medals and Indian Army personnel on stage at the Surya Spiti Challenge", credit: "Photo: EVENTFAQS, 2025 edition" },
        { src: "/images/spiti-awards.jpg", alt: "An Indian Army officer congratulating winners on the podium at the Spiti Marathon 2024", credit: "Photo: spitimarathon.com, 2024 edition" },
      ],
    }, {
      name: "The Wellness Flow",
      meta: "Ace Blend × YKBI Pilates × GetWetFit · JW Marriott Juhu",
      feature: true,
      image: "/images/flow-backdrop.jpg",
      alt: "The Wellness Flow backdrop on a poolside deck at JW Marriott Juhu, with mats and rolled towels laid out",
      lead: "Pilates and sound healing under the palms at JW Marriott Juhu.",
      story: [
        "We collaborated with YKBI Pilates and GetWetFit to bring a fitness Pilates and sound healing session to JW Marriott Juhu.",
        "The deck became the studio: a clean backdrop, mats spaced out with rolled towels and drinks beside them, and guests working through the session with the sea behind the palms.",
      ],
      points: ["Collaboration with YKBI Pilates and GetWetFit", "Pilates and sound healing session at JW Marriott Juhu"],
      tags: ["Pilates", "Sound healing", "Brand collaboration", "Wellness"],
      gallery: [{ src: "/images/flow-session.jpg", alt: "Guests stretching with bands on mats during the Pilates session, palm trees behind" }],
    }, {
      name: "DJ Yoga & Lattes",
      meta: "Ace Blend × Way Well · Jio World Plaza",
      feature: true,
      image: "/images/yoga-stage.jpg",
      alt: "An instructor holding a pose on a raised stage in front of a red Jio World Plaza DJ Yoga and Lattes backdrop",
      lead: "Yoga and Pilates to a DJ set, inside Jio World Plaza.",
      story: [
        "We worked with Way Well on a DJ yoga and Pilates session at Jio World Plaza.",
        "A branded stage and DJ counter set the tone, and rows of green mats turned the marble floor and its lit stone walls into a studio.",
      ],
      points: ["Collaboration with Way Well", "DJ yoga and Pilates session at Jio World Plaza"],
      tags: ["DJ yoga", "Pilates", "Brand collaboration", "Wellness"],
      gallery: [{ src: "/images/yoga-session.jpg", alt: "Rows of guests seated in meditation on green mats at Jio World Plaza" }],
    }],
  },
  {
    slug: "projects", kind: "Project experience", title: "Event projects", role: "Festivals, concerts, college shows and planning", when: "2024 – 2026",
    summary: "Lollapalooza, Rolling Loud India, Sunburn, the Wilson College festival and more.",
    tags: ["Festivals", "Concerts", "College events"], stat: "7", statNote: "projects", image: "/images/me-crew.jpg", points: [],
    collage: ["/images/lolla-gate.jpg", "/images/rolling-stage.jpg", "/images/ole-stage.jpg", "/images/mello-stage.jpg", "/images/swara-show.jpg", "/images/imagica-castle.jpg"],
    projects: [
      {
        ...fromRole("lolla"),
        name: "Lollapalooza India",
        feature: true,
        image: "/images/lolla-gate.jpg",
        alt: "The colourful Lollapalooza India entrance gate under a clear sky",
        lead: "Keeping cashless payments running at one of India's biggest live music festivals.",
        story: [
          "I joined AtomX Corporation as an Operations Associate for Lollapalooza India in January 2026. My area was cashless payment operations, the system people rely on every time they buy something inside the grounds.",
          "In a crowd that size a payment problem cannot wait. A stalled transaction quickly becomes a queue, so the job was to keep transactions flowing, deal with issues as they came up and stay coordinated with the wider operations team through the show.",
          "It taught me to stay calm under pressure, explain things clearly to people who are in a hurry and fix problems while everything around me carried on.",
        ],
        tags: ["Cashless payments", "Operations", "Real-time problem solving", "High footfall"],
        gallery: [
          { video: "/videos/lolla-wheel.mp4", poster: "/videos/lolla-wheel-poster.jpg", alt: "A ferris wheel lit in changing patterns at night" },
          { video: "/videos/lolla-stage.mp4", poster: "/videos/lolla-stage-poster.jpg", alt: "Lights and fire at the Perry's stage at night" },
        ],
      },
      {
        ...fromRole("rolling"),
        feature: true,
        lead: "Getting the venue branding up, checked and finished on time for Rolling Loud India.",
        story: [
          "I volunteered with District as an Event Branding Coordinator for Rolling Loud India in November 2025, working on the venue branding and setup.",
          "Branding has a fixed deadline: it has to be in place before the gates open. My part was coordinating the setup, allocating the workforce across tasks and following the execution through until the work was complete.",
          "It was practical training in planning people against time, keeping instructions clear on a large site and closing out every task on schedule.",
        ],
        tags: ["Venue branding", "Workforce allocation", "On-site setup", "On-time delivery"],
        image: "/images/rolling-stage.jpg",
        alt: "The Rolling Loud India stage at night with purple lights and columns of fire above the crowd",
        gallery: [
          { src: "/images/rolling-crew.jpg", alt: "Production crew in high-visibility vests going over a site plan", },
          { src: "/images/rolling-plan.jpg", alt: "A hand pointing at the venue site plan with a pen" },
        ],
      },
      {
        ...fromRole("wilson"),
        name: "Olé, Wilson College festival",
        feature: true,
        image: "/images/ole-stage.jpg",
        alt: "The Olé Dobara stage with LED screens and lighting truss, seen from the balcony",
        lead: "Heading the technical department for Olé, the Wilson College festival.",
        story: [
          "From November 2025 to January 2026 I was Head of the Technical Department at Wilson College, responsible for the technical planning and execution of the festival.",
          "That covered sound and lighting, vendor coordination and logistics, along with supervising the student teams on the ground.",
          "The role meant planning ahead, giving each person a clear job and dealing with problems quickly while the programme was running.",
        ],
        tags: ["Team leadership", "Technical planning", "Sound and lighting", "Vendor coordination"],
        gallery: [
          { src: "/images/ole-console.jpg", alt: "A sound mixing console with performers rehearsing on the stage behind it" },
          { src: "/images/ole-lights.jpg", alt: "Blue lights on a truss with equipment cases during setup at night" },
          { src: "/images/ole-crew.jpg", alt: "A crew member with a radio and earpiece beside a large LED screen" },
          { src: "/images/ole-ring.jpg", alt: "A lit boxing ring with an audience in the college courtyard" },
          { src: "/images/ole-install.jpg", alt: "A vintage car displayed behind large painted letters" },
          { src: "/images/ole-team.jpg", alt: "The festival team posing under colourful drapes beside the Olé Dobara banner" },
        ],
      },
      {
        ...fromRole("swarathma"),
        name: "Swarathma, Mumbai show",
        feature: true,
        image: "/images/swara-show.jpg",
        alt: "Swarathma performing in front of their name in red lights, with the audience filming",
        lead: "Backstage for the Mumbai show of Swarathma's India Tour.",
        story: [
          "In May 2024 I joined the Swarathma India Tour as an Event Intern for the Mumbai show.",
          "I assisted with the live concert setup and backstage coordination, and supported communication between the artists and the crew during the show.",
          "It was a close look at how a live performance depends on timing, clear messages and everyone knowing what happens next.",
        ],
        tags: ["Backstage", "Live concert setup", "Artist and crew communication"],
        gallery: [{ src: "/images/swara-desk.jpg", alt: "The sound desk facing the stage, with a Swarathma India Tour 2024 screen" }],
      },
      {
        ...fromRole("sunburn"),
        name: "Sunburn × Marshmello",
        feature: true,
        image: "/images/mello-stage.jpg",
        alt: "Marshmello waving the Indian flag on stage under white lights",
        lead: "Running merchandise at the Sunburn Marshmello concert.",
        story: [
          "In March 2024 I worked as Merchandise Coordinator for Sunburn at the Marshmello concert, looking after merchandise operations at a large music festival.",
          "The work ran from stock to sale: keeping track of inventory, supervising the volunteer team and handling customers at the counter.",
          "It was early, direct experience of leading people, keeping stock in order and staying helpful with a queue waiting.",
        ],
        tags: ["Merchandise", "Inventory", "Volunteer supervision", "Sales"],
        gallery: [{ src: "/images/mello-merch.jpg", alt: "Stacks of bagged Marshmello merchandise T-shirts ready for sale" }, { video: "/videos/mello-show.mp4", poster: "/videos/mello-show-poster.jpg", alt: "The concert ground and stage being set up in daylight" }],
      },
      {
        ...fromRole("imagica"),
        name: "Intercollegiate event, Imagicaa",
        feature: true,
        image: "/images/imagica-castle.jpg",
        alt: "The lit castle at Imagicaa reflected in the water at dusk",
        lead: "Keeping participants moving at an intercollegiate event at Imagicaa.",
        story: [
          "In November 2024 I volunteered with Imagicaaworld Entertainment on event coordination for an intercollegiate event.",
          "I managed event execution and participant flow, and coordinated the volunteers so that operations stayed smooth.",
          "With many colleges in one place, clear directions and quick communication between volunteers mattered most.",
        ],
        tags: ["Participant flow", "Volunteer coordination", "Event execution"],
        gallery: [
          { video: "/videos/imagica-night.mp4", poster: "/videos/imagica-night-poster.jpg", alt: "The crowd watching the Imagicaa stage with its lights and screens" },
          { src: "/images/imagica-stage.jpg", alt: "A crowd silhouetted in front of a lit stage at night" },
        ],
      },
      { name: project.title, meta: project.org, points: project.points },
    ],
  },
];
