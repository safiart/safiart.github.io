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
