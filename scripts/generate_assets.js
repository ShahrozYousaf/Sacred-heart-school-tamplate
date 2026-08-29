import fs from 'fs';
import path from 'path';

const ASSET_ICONS = {
  graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#FFFFFF" stroke="none"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="9" y1="6" x2="9.01" y2="6"/><line x1="15" y1="6" x2="15.01" y2="6"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  sunrise: '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h20"/><path d="M19.07 10.93l-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  science: '<path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
  computer: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H7v4h10v-4h-2c-.55 0-1-.45-1-1v-2.34"/><path d="M6 4h12v7a6 6 0 0 1-12 0V4z"/>',
  art: '<circle cx="13.5" cy="6.5" r=".5" fill="#FFFFFF"/><circle cx="17.5" cy="10.5" r=".5" fill="#FFFFFF"/><circle cx="8.5" cy="7.5" r=".5" fill="#FFFFFF"/><circle cx="6.5" cy="12.5" r=".5" fill="#FFFFFF"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.12 0-.92.75-1.67 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#FFFFFF" stroke="none"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>'
};

function makeAssetIcon(iconName) {
  return `<svg x="-38" y="-38" width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      ${ASSET_ICONS[iconName] || ASSET_ICONS.book}
    </svg>`;
}

function makeEducationalSvg(title, subtitle, category, bg1, bg2, iconName) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    </pattern>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000000" flood-opacity="0.3"/>
    </filter>
  </defs>

  <rect width="800" height="500" fill="url(#bgGrad)"/>
  <rect width="800" height="500" fill="url(#grid)"/>

  <circle cx="750" cy="50" r="220" fill="rgba(255,255,255,0.06)"/>
  <circle cx="50" cy="450" r="180" fill="rgba(244,196,0,0.08)"/>

  <rect x="60" y="60" width="180" height="34" rx="17" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <text x="150" y="82" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.2">
    ${category.toUpperCase()}
  </text>

  <g filter="url(#shadow)" transform="translate(400, 230)">
    <circle cx="0" cy="0" r="70" fill="rgba(255,255,255,0.15)" stroke="rgba(244,196,0,0.8)" stroke-width="3"/>
    ${makeAssetIcon(iconName)}
  </g>

  <text x="400" y="360" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    ${title}
  </text>
  <text x="400" y="395" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="15" fill="rgba(255,255,255,0.88)" text-anchor="middle">
    ${subtitle}
  </text>
  <text x="400" y="440" font-family="-apple-system, sans-serif" font-size="12" font-weight="600" fill="#F4C400" letter-spacing="2" text-anchor="middle">
    SACRED HEART GIRLS HIGH SCHOOL • TREEZA TOWN
  </text>
</svg>`;
}

const assets = [
  { path: 'assets/images/hero/hero-bg.jpg', svg: makeEducationalSvg('Empowering Female Leaders', 'Academic Excellence, Moral Integrity & Compassionate Service', 'Treeza Town Campus', '#04552D', '#08783F', 'graduation') },
  { path: 'assets/images/hero/hero-students.jpg', svg: makeEducationalSvg('Excellence in Girls Education', 'Ranked #1 Matric Board Distinction Institution', 'Student Life', '#A80F16', '#D71920', 'star') },
  { path: 'assets/images/school/campus-main.jpg', svg: makeEducationalSvg('Historic Campus & Modern Facilities', 'Safe, Eco-Friendly & Inspiring Learning Environment', 'Our Campus', '#08783F', '#04552D', 'building') },
  { path: 'assets/images/school/principal.jpg', svg: makeEducationalSvg('Office of the Principal', 'Sr. Margaret Theresa • M.Ed., M.A. English', 'Administration', '#A80F16', '#04552D', 'user') },
  { path: 'assets/images/gallery/campus-1.jpg', svg: makeEducationalSvg('Main Academic Quadrangle & Grounds', 'Treeza Town Main Campus', 'Campus', '#04552D', '#08783F', 'building') },
  { path: 'assets/images/gallery/campus-2.jpg', svg: makeEducationalSvg('Morning Assembly & Values Reflection', 'Nurturing Character and Fellowship', 'Campus Life', '#08783F', '#A80F16', 'sunrise') },
  { path: 'assets/images/gallery/science-1.jpg', svg: makeEducationalSvg('State-of-the-Art Science Laboratories', 'Hands-on Scientific Inquiry & Discovery', 'STEM & Labs', '#04552D', '#111111', 'science') },
  { path: 'assets/images/gallery/science-2.jpg', svg: makeEducationalSvg('Digital Computing & Robotics Center', 'Coding, Logic & 21st-Century Tech Skills', 'Computer Lab', '#08783F', '#04552D', 'computer') },
  { path: 'assets/images/gallery/science-3.jpg', svg: makeEducationalSvg('Annual Science Exhibition Displays', 'Award-winning Student STEM Innovations', 'Science Fair', '#D71920', '#A80F16', 'science') },
  { path: 'assets/images/gallery/academics-1.jpg', svg: makeEducationalSvg('Central Heritage Library & Research Hall', '15,000+ Books & Digital Journal Archive', 'Library', '#A80F16', '#04552D', 'book') },
  { path: 'assets/images/gallery/academics-2.jpg', svg: makeEducationalSvg('Matric Board Distinction Felicitation', 'Honoring 100% Board Pass Rate & Top Scorers', 'Achievements', '#D71920', '#F4C400', 'trophy') },
  { path: 'assets/images/gallery/sports-1.jpg', svg: makeEducationalSvg('Annual Athletics & Sports Championship', 'Fostering Physical Fitness & Team Spirit', 'Sports Arena', '#08783F', '#F4C400', 'trophy') },
  { path: 'assets/images/gallery/activities-1.jpg', svg: makeEducationalSvg('Fine Arts, Painting & Calligraphy Guild', 'Expressing Creativity & Traditional Artistry', 'Arts & Culture', '#A80F16', '#D71920', 'art') },
  { path: 'assets/images/gallery/activities-2.jpg', svg: makeEducationalSvg('Sacred Heart Choral Music Society', 'Harmonious Vocal & Orchestral Training', 'Music & Choir', '#04552D', '#A80F16', 'music') },
  { path: 'assets/images/gallery/activities-3.jpg', svg: makeEducationalSvg('Senior Girl Guides & Leadership Troop', 'First-Aid, Community Care & Self-Reliance', 'Girl Guides', '#08783F', '#04552D', 'compass') },
  { path: 'assets/images/gallery/activities-4.jpg', svg: makeEducationalSvg('Treeza Town Environmental Action Drive', 'Green Campus & Eco-Awareness Campaign', 'Community Care', '#04552D', '#08783F', 'leaf') }
];

const requestedAssets = new Set(process.argv.slice(2));
const selectedAssets = requestedAssets.size ? assets.filter(a => requestedAssets.has(a.path)) : assets;

selectedAssets.forEach(a => {
  const dir = path.dirname(a.path);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(a.path, Buffer.from(a.svg));
});

console.log('All visual image assets created successfully.');
