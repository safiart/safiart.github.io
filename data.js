/* =========================================================
   SAFI PORTFOLIO — EDIT THIS FILE TO UPDATE YOUR SITE
   You never need to touch index.html, style.css or script.js.
   ========================================================= */

const SITE = {
  name: "Sara Fighera",
  brand: "SAFI",
  role: "Game Artist · 3D & 2D Generalist",
  tagline: "I design and build stylized characters, environments and animations for mobile games, taking them from first sketch to game-ready assets in Unity.",
  // Short facts shown as chips under the tagline. Delete or edit freely.
  facts: ["Lead Game Artist at Lucky Kat Studios", "5+ years making games", "Based in the Netherlands"],
  about:
    "I'm Sara, a game artist who loves taking characters from a rough concept all the way to life in-engine. As Lead Game Artist at Lucky Kat Studios I set the visual direction for new mobile games, lead a small art team and handle the full 3D pipeline: modeling, hand-painted textures, rigging, animation, VFX and shaders in Unity.\nBefore that I animated characters for Unreal Engine 5 games in Italy, and I still keep a traditional practice going with oil painting, pastels and life drawing. I'm available for freelance work.",

  // Optional image shown very faintly over the gradient behind the logo (2560 × 1440 px, JPG/WebP, under ~500 KB).
  // Put it in images/ and write its path here, e.g. "images/cover.jpg". Leave "" for no cover.
  cover: "",
  coverOpacity: 0.12, // 0 = invisible, 1 = fully visible. 0.08–0.18 keeps it subtle.

  // >>> PUT YOUR EMAIL HERE (used by the contact form and email button) <<<
  email: "safi.art.studio@gmail.com",

  // Links shown in the footer / contact section. Delete any line you don't use.
  links: {
    ArtStation: "https://sarafighera8.artstation.com/",
    // LinkedIn: "https://www.linkedin.com/in/your-name",
    // Instagram: "https://instagram.com/your-name",
  },

  // Software chips shown in the About section (from the CV).
  tools: ["Blender", "Maya", "ZBrush", "Substance Painter", "Photoshop", "Illustrator",
          "After Effects", "Spine", "Unity (Shader Graph, VFX)", "Unreal Engine 5"],
};

/* ---------------------------------------------------------
   WORK EXPERIENCE (newest first) — shown in the Experience section.
   "summary" and "points" are both optional; delete the whole
   EXPERIENCE list (or leave it empty) to hide the section.
   --------------------------------------------------------- */
const EXPERIENCE = [
  { role: "Lead Game Artist", company: "Lucky Kat Studios", location: "The Hague, Netherlands",
    dates: "Jun 2026 – Present",
    points: [
      "Lead visual direction and art production for mobile games",
      "Create visual mockups and establish the artistic direction for new game concepts",
      "Handle the full 3D production pipeline, from concept to Unity implementation",
      "Manage a small team of artists, planning tasks, setting realistic timelines, and ensuring deadlines are met",
      "Review artwork and provide feedback to maintain visual consistency and quality",
      "Act as the bridge between the Art and Development teams, ensuring smooth communication and implementation",
      "Participate in the Ideation Group, proposing new game concepts, mechanics, and visual ideas to Producers",
    ] },
  { role: "Senior Artist", company: "Lucky Kat Studios", location: "The Hague, Netherlands",
    dates: "Oct 2023 – Jan 2026",
    points: [
      "Mentorship: guidance and mentorship for junior 3D artists, supporting their skill development and project execution",
      "3D modeling: complex, high-quality 3D models for various projects",
      "Quality control: reviewing and critiquing junior artists' work to keep quality and consistency across projects",
      "Pipeline optimization: working with the technical team to make the 3D art pipeline more efficient",
      "Quality assurance: making sure all 3D assets meet high quality standards and are optimized for their intended use",
      "Collaboration and feedback: fostering a positive, open working environment within the art team and across departments",
      "Artistic innovation: encouraging creative experimentation to push the boundaries of visual storytelling",
    ] },
  { role: "Game Artist", company: "Lucky Kat Studios", location: "The Hague, Netherlands",
    dates: "Oct 2022 – Oct 2023",
    points: [
      "3D production pipeline from concept to final implementation",
      "Following the Art Lead's direction and bringing the mockups to life",
      "Stylized characters, environments, and props",
      "Creation of VFX and shaders",
      "Creation of UI elements, icons, and other 2D game assets",
      "Optimization of assets for mobile platforms",
    ] },
  { role: "Animator", company: "Leaf Games Studios", location: "Rome, Italy",
    dates: "Oct 2021 – Jun 2022",
    summary: "In-game animations for Seven Sins, a horror game in Unreal Engine 5." },
  { role: "Character Artist / Animator", company: "Red 32 team", location: "Venice, Italy",
    dates: "Jan 2021 – Sep 2021",
    summary: "Modeled, textured and animated realistic characters for Eleven Years Ago, a puzzle game released in Unreal Engine 5, which won the Video Game Student Awards 2022 (IT). Created and animated characters for RedRum, an arcade game presented at Milan Games Week." },
];

/* Category filter buttons, in order. "All" is added automatically. */
const CATEGORIES = [
  "3D Characters",
  "Digital Drawings",
  "Traditional Art",
  "Animation",
];

/* ---------------------------------------------------------
   PROJECTS
   - Put images in images/projects/ and list them in "images".
   - The first image is the tile thumbnail (or set "thumb").
   - "videos" is optional: a list of { src: ".mp4 path", poster: "image shown before it plays" }.
     Videos show after the images; add "videoFirst: true" to show them first.
   - "featured: true" shows it in the big strip at the top.
   - In descriptions, "\n" starts a new paragraph.
   --------------------------------------------------------- */
const PROJECTS = [
  /* ---------- 3D Characters ---------- */
  { title: "Stylized Characters", category: "3D Characters", featured: true,
    description: "A set of characters I made for Convoy Clash, a mobile prototype.\nAll characters share the same rig and each uses a simple 300px atlas texture. All assets done within one working week.",
    images: ["images/projects/stylized-characters-01.jpg", "images/projects/stylized-characters-02.jpg",
             "images/projects/stylized-characters-03.jpg", "images/projects/stylized-characters-04.jpg"],
    videos: [{ src: "images/projects/stylized-characters-05.mp4", poster: "images/projects/stylized-characters-05-poster.jpg" }] },
  { title: "Stylized Characters – Mobile", category: "3D Characters",
    description: "Stylized characters I made for the mobile game Squad Rush.\nAll characters use the same rig and are textured with a simple gradient atlas, plus cards for eye expressions (blink, death, open). All models done within one working week and implemented in Unity.",
    images: ["images/projects/stylized-characters-mobile-01.jpg", "images/projects/stylized-characters-mobile-02.jpg",
             "images/projects/stylized-characters-mobile-03.jpg"],
    videos: [{ src: "images/projects/stylized-characters-mobile-04.mp4", poster: "images/projects/stylized-characters-mobile-04-poster.jpg" }] },
  { title: "Lord of Death", category: "3D Characters",
    description: "A stylized low-poly character for the mobile game Dig Duels.\nDesigned for mobile performance and small-screen readability: strong silhouettes, exaggerated proportions and hand-painted textures. Modeled in Blender, textured in Substance Painter and Photoshop.\nCreated in 2 working days, from concept to final textures.",
    images: ["images/projects/lord-of-death-01.webp", "images/projects/lord-of-death-02.webp",
             "images/projects/lord-of-death-03.webp", "images/projects/lord-of-death-04.webp"] },
  { title: "King of Light", category: "3D Characters", featured: true,
    description: "A stylized low-poly character for the mobile game Dig Duels: a righteous King who battles Evil and Darkness to make the Light prevail and save his kingdom.\nDesigned for mobile performance and small-screen readability: strong silhouettes, exaggerated proportions and hand-painted textures. Modeled in Blender, textured in Substance Painter and Photoshop.\nCreated in 2 working days, from concept to final textures.",
    images: ["images/projects/king-of-light-01.webp", "images/projects/king-of-light-02.webp",
             "images/projects/king-of-light-03.webp", "images/projects/king-of-light-04.webp"] },
  { title: "Queen of Nature", category: "3D Characters", featured: true,
    description: "A stylized low-poly character for the mobile game Dig Duels: a wise Queen living in the forest, whose duty is to protect Mother Nature's Sanctuary.\nDesigned for mobile performance and small-screen readability: strong silhouettes, exaggerated proportions and hand-painted textures. Modeled in Blender, textured in Substance Painter and Photoshop.\nCreated in 2 working days, from concept to final textures.",
    images: ["images/projects/queen-of-nature-01.webp", "images/projects/queen-of-nature-02.webp",
             "images/projects/queen-of-nature-03.webp", "images/projects/queen-of-nature-04.webp"] },
  { title: "Count of Chaos", category: "3D Characters",
    description: "A stylized low-poly character for the mobile game Dig Duels: a crazy Count with a lazy eye, known for landing punches... and jokes.\nDesigned for mobile performance and small-screen readability: strong silhouettes, exaggerated proportions and hand-painted textures. Modeled in Blender, textured in Substance Painter and Photoshop.\nCreated in 2 working days, from concept to final textures.",
    images: ["images/projects/count-of-chaos-01.webp", "images/projects/count-of-chaos-02.webp",
             "images/projects/count-of-chaos-03.webp", "images/projects/count-of-chaos-04.webp"] },
  { title: "Mini Characters", category: "3D Characters",
    description: "A small collection of mini characters for a top-down mobile game.\nGiven their tiny on-screen size they had to be very minimal, with huge heads and clean silhouettes for maximum readability.",
    images: ["images/projects/mini-characters-02.jpg", "images/projects/mini-characters-03.webp",
             "images/projects/mini-characters-04.webp", "images/projects/mini-characters-05.webp",
             "images/projects/mini-characters-06.webp"] },
  { title: "Kumo The Kat – IP", category: "3D Characters", featured: true, videoFirst: true,
    description: "Kumo is the studio mascot of Lucky Kat Studios. I worked closely with the art team to explore and refine the character's visual direction: simple, expressive, and adaptable across the brand.\nKumo was designed as a scalable IP used across games, branding and digital content, aimed at a mainstream audience. I worked on the final 3D character design and animations.",
    images: ["images/projects/kumo-the-kat-02.webp", "images/projects/kumo-the-kat-04.webp"],
    videos: [{ src: "images/projects/kumo-the-kat-01.mp4", poster: "images/projects/kumo-the-kat-01-poster.jpg" }] },

  /* ---------- Digital Drawings ---------- */
  { title: "Cecia – AFK Journey Fan Art", category: "Digital Drawings",
    description: "Fan art of Cecia from AFK Journey.\nInspired by Art Nouveau, my favourite art movement, I combined elegant flowing shapes, thorns and intricate golden ornaments into a tarot card composition, playing with the contrast between delicate decoration and the character's darker, mysterious atmosphere.",
    images: ["images/projects/afk-cecia-01.webp"] },
  { title: "Dig Duels: Game Banner", category: "Digital Drawings",
    description: "A promotional banner for a mobile game, combining my own 3D artwork with AI-assisted image generation and digital painting.\nI used AI in the exploration phase to try styles, palettes and compositions. Then I posed my own 3D character models in Blender as references, and painted over the result in Photoshop: refining the characters, fixing details, and adjusting lighting and colour. The artistic direction, character design and final decisions stayed in my hands.",
    images: ["images/projects/dig-duels-banner-01.webp", "images/projects/dig-duels-banner-02.webp"] },
  { title: "Steampunk Arena Environment", category: "Digital Drawings",
    description: "An environment for the mobile game Siege Squad, where I was responsible for the whole art direction.\nThe theme for this arena was Steampunk. I built it in multiple layers so we could use a parallax effect in Unity, adding depth during combat and a cinematic camera feel.",
    images: ["images/projects/steampunk-arena-01.webp", "images/projects/steampunk-arena-02.webp",
             "images/projects/steampunk-arena-03.webp"] },
  { title: "Gladiator Arena", category: "Digital Drawings",
    description: "An environment for the mobile game Siege Squad, where I was responsible for the overall art direction.\nThe theme was Gladiator: the atmosphere of a lively Roman colosseum. Built in separate layers for a parallax effect in Unity, giving depth and a cinematic combat camera.\nI also designed the little spectators in the stands, which the developer animated cheering and jumping in Unity so every battle feels like a real spectacle.",
    images: ["images/projects/gladiator-arena-01.webp", "images/projects/gladiator-arena-02.webp",
             "images/projects/gladiator-arena-03.webp"] },
  { title: "Castle Background", category: "Digital Drawings",
    description: "The main menu background for the mobile game Siege Squad, where I was responsible for the overall art direction.\nI wanted a calm, neutral background that wouldn't take attention away from the main toy (the siege squad). Built in separate layers for a parallax effect in Unity, for a more cinematic camera while crafting and expanding your squad.",
    images: ["images/projects/castle-background-01.webp", "images/projects/castle-background-02.webp"] },

  /* ---------- Traditional Art ---------- */
  { title: "Tender Lovers", category: "Traditional Art",
    description: "A traditional painting inspired by the expressive art of Denis Sarazhin, exploring love through tenderness, trust and human connection: a man who doesn't just hold his partner, but supports her, lifts her up, and gives her the freedom to flourish.",
    images: ["images/projects/tender-lovers-01.webp"] },
  { title: "Holding Hope", category: "Traditional Art",
    description: "A fragile flame cradled between two hands, sheltered from the darkness. A quiet reminder that even in the deepest night, a little light (hope) is worth holding on to.\nA small study to practise coloured pencils and subsurface scattering (fingertips, candle).",
    images: ["images/projects/holding-hope-01.webp"] },
  { title: "Traditional Study: Le Comte Robert de Montesquiou", category: "Traditional Art",
    description: "A large-scale study of Giovanni Boldini's Portrait of Count Robert de Montesquiou.\nI like to call myself a chameleon artist: someone who enjoys leaving their comfort zone and adapting to different styles. With pencils and oil pastels I set out to recreate Boldini's elegance, rich textures and dramatic light.\nMedium: pencils & oil pastels, 100×70 cm. Original artwork: Giovanni Boldini.",
    images: ["images/projects/montesquiou-study-01.webp", "images/projects/montesquiou-study-02.webp",
             "images/projects/montesquiou-study-03.webp"] },
  { title: "Gouache & Watercolor Practice", category: "Traditional Art",
    description: "My little fish-shaped pencil sharpener got a starring role in this watercolour experiment. Just having fun with colours, flowing watercolours and a little fishy inspiration.",
    images: ["images/projects/gouache-watercolor-01.webp"] },
  { title: "Card Miniature", category: "Traditional Art",
    description: "A tiny miniature made to fit in a hóngbāo (红包), the traditional red envelope for monetary gifts. Made for a friend moving to China, for good luck and blessings: in Chinese culture red represents energy, happiness and good fortune.",
    images: ["images/projects/card-miniature-01.webp"] },
  { title: "Live Model Session", category: "Traditional Art",
    description: "A selection of sketches from years of life drawing classes with a variety of models.\nMost come from quick posing exercises, where the model holds a pose for just 5–10 minutes: capturing the essence of a pose in a few strokes, against the clock.",
    images: ["images/projects/live-model-session-01.webp"] },
  { title: "Anatomy Study", category: "Traditional Art",
    description: "A 2-hour anatomy study drawn at a café over coffee.\nThe kind of sketch I make regularly and often leave unfinished: not every drawing needs to become a finished piece. Sometimes it's about enjoying the process, observing, and keeping my hand moving.",
    images: ["images/projects/anatomy-study-01.webp", "images/projects/anatomy-study-03.webp"] },
  { title: "Life Model Studies", category: "Traditional Art",
    description: "Quick poses from live figure drawing: only a few minutes to capture the human body in its most essential form.\nNo time for perfection or overthinking, just instinct, observation and expressive lines, finding the gesture, weight and rhythm of a pose.",
    images: ["images/projects/life-model-studies-01.webp"] },
  { title: "Elderly Woman", category: "Traditional Art",
    description: "One of my favourite life drawing models: an elderly lady with the most wonderfully colourful soul. I wanted to capture more than her features: all the life, character and beauty that comes with growing older. So I picked up my brightest colours and let them do the talking.",
    images: ["images/projects/elderly-woman-01.webp"] },
  { title: "Life Model Dance Study", category: "Traditional Art",
    description: "15 minutes, one dancing model, and as many poses as I could capture.\nAn exercise in speed, gesture and movement: defining recognisable silhouettes and body language with a few quick, confident lines.",
    images: ["images/projects/life-model-dance-study-01.webp"] },
  { title: "Egon Schiele Tribute", category: "Traditional Art",
    description: "A little tribute to Egon Schiele, one of my all-time favourite artists. I admire how he captures the human figure with a few expressive lines, simplifying anatomy and exaggerating shapes until the body becomes raw and full of emotion.",
    images: ["images/projects/egon-schiele-tribute-01.webp"] },

  /* ---------- Animation ---------- */
  { title: "Cosmocadia Game Animations", category: "Animation",
    description: "Some of the (many) animations I made for the Cosmocadia mobile game relaunch.\nAll characters were modeled, textured, rigged and animated by me. I added extra physics bones for bounce and follow-through in-game.",
    videos: [{ src: "images/projects/cosmocadia-animations-01.mp4", poster: "images/projects/cosmocadia-animations-01-poster.jpg" },
             { src: "images/projects/cosmocadia-animations-02.mp4", poster: "images/projects/cosmocadia-animations-02-poster.jpg" }] },
  { title: "SaRAH!", category: "Animation",
    description: "An animation made to a funny audio clip I found on Instagram. I had fun with the acting and her facial expressions (please don't mind my face in the top-left corner!). Unmute for sound.",
    videos: [{ src: "images/projects/sarah-01.mp4", poster: "images/projects/sarah-01-poster.jpg" }] },
  { title: "Cosmocadia Critters", category: "Animation",
    description: "Cosmocadia is a cozy web3 builder game where players create their dream paradise on a mysterious island. I led the art direction for the island's only inhabitants: critters so cute and squishy you'd want to give them a hug.\nFrom early concept sketches imagining them as clumsy plushies to low-poly modeling, texturing, rigging and animation. Each critter is tied to a unique island resource and gives players special bonuses.",
    images: ["images/projects/cosmocadia-critters-01.jpg"],
    videos: [{ src: "images/projects/cosmocadia-critters-03.mp4", poster: "images/projects/cosmocadia-critters-03-poster.jpg" },
             { src: "images/projects/cosmocadia-critters-04.mp4", poster: "images/projects/cosmocadia-critters-04-poster.jpg" },
             { src: "images/projects/cosmocadia-critters-05.mp4", poster: "images/projects/cosmocadia-critters-05-poster.jpg" },
             { src: "images/projects/cosmocadia-critters-06.mp4", poster: "images/projects/cosmocadia-critters-06-poster.jpg" }] },
];
