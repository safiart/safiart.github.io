/* =========================================================
   SAFI PORTFOLIO — EDIT THIS FILE TO UPDATE YOUR SITE
   You never need to touch index.html, style.css or script.js.
   ========================================================= */

const SITE = {
  name: "Sara Fighera",
  brand: "SAFI",
  role: "Generalist Artist",
  tagline: "Stylized characters · 3D/2D pipeline ownership",
  about:
    "I'm a generalist artist focused on stylized characters for games, from concept and 2D illustration to sculpting, texturing and animation. I take characters through the full 3D/2D pipeline and I'm available for freelance work.",

  // >>> PUT YOUR EMAIL HERE (used by the contact form and email button) <<<
  email: "safi.art.studio@gmail.com",

  // Links shown in the footer / contact section. Delete any line you don't use.
  links: {
    ArtStation: "https://sarafighera8.artstation.com/",
    // LinkedIn: "https://www.linkedin.com/in/your-name",
    // Instagram: "https://instagram.com/your-name",
  },

  // Software chips shown in the About section. CHECK THIS — it's a guess, replace with what you use.
  tools: ["Blender", "ZBrush", "Substance Painter", "Photoshop", "Unity", "Spine"],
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
  "Digital Drawing",
  "Animations",
  "Traditional Arts",
  "Oil on canvas",
  "Life drawing",
  "App Store",
];

/* ---------------------------------------------------------
   PROJECTS
   - Put images in images/projects/ and list them in "images".
   - The first image is the thumbnail.
   - "video" is optional: a YouTube/Vimeo embed link or an .mp4 path.
   - "featured: true" shows it in the big strip at the top.
   - Projects with no images yet show a placeholder tile.
   --------------------------------------------------------- */
const PROJECTS = [
  { title: "King of Light", category: "3D Characters", featured: true,
    description: "", images: [] },
  { title: "Queen of Nature", category: "3D Characters", featured: true,
    description: "", images: [] },
  { title: "Lord of Death", category: "3D Characters",
    description: "", images: [] },
  { title: "Count of Chaos", category: "3D Characters",
    description: "", images: [] },
  { title: "Stylized Characters", category: "3D Characters", featured: true,
    description: "", images: [] },
  { title: "Stylized Characters – Mobile", category: "3D Characters",
    description: "", images: [] },
  { title: "Convoy Clash Characters", category: "3D Characters",
    description: "All assets made in one week. A small atlas texture per character.", images: [] },
  { title: "Mini Characters", category: "3D Characters",
    description: "", images: [] },
  { title: "Kumo The Kat – IP", category: "3D Characters", featured: true,
    description: "Kumo was designed as a scalable IP used across games, branding and digital content — a studio mascot aimed at a mainstream audience. I worked on the final character design and took ownership of the end-to-end 3D production.",
    images: [] },
  { title: "The Modeling of Tofu", category: "3D Characters",
    description: "", images: [] },
  { title: "Steampunk Arena Environment", category: "3D Characters",
    description: "", images: [] },

  { title: "HandKeyed Animation", category: "Animations",
    description: "", images: [], video: "" },
  { title: "Animation Test", category: "Animations",
    description: "", images: [], video: "" },

  { title: "Spell Duel – Game Visual Direction", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Game Banner", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Game Banner – Loot Snake", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Gladiator Arena", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Castle Background", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Cosmocadia Critters", category: "Digital Drawing",
    description: "", images: [] },
  { title: "Card Miniature", category: "Digital Drawing",
    description: "", images: [] },
  { title: "SaRAH!", category: "Digital Drawing",
    description: "", images: [] },

  { title: "Tender Lovers", category: "Oil on canvas",
    description: "", images: [] },
  { title: "Holding Hope", category: "Oil on canvas",
    description: "", images: [] },
  { title: "Traditional Study: Le Comte Robert de Montesquiou", category: "Traditional Arts",
    description: "", images: [] },
  { title: "Gouache & Watercolor Practice", category: "Traditional Arts",
    description: "", images: [] },

  { title: "Live Model Session", category: "Life drawing",
    description: "", images: [] },
  { title: "Anatomy Study", category: "Life drawing",
    description: "", images: [] },
  { title: "Life Model Studies", category: "Life drawing",
    description: "", images: [] },
  { title: "Elderly Woman", category: "Life drawing",
    description: "", images: [] },
  { title: "Life Model Dance Study", category: "Life drawing",
    description: "", images: [] },
  { title: "Egon Schiele Tribute", category: "Life drawing",
    description: "", images: [] },
];

/* EXAMPLE of a finished project entry:
  { title: "King of Light", category: "3D Characters", featured: true,
    description: "Stylized hero sculpted in ZBrush, textured in Substance.",
    images: ["images/projects/king-of-light-1.jpg", "images/projects/king-of-light-2.jpg"],
    video: "https://www.youtube.com/embed/VIDEO_ID" },
*/
