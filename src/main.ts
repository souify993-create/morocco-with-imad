import './styles.css';

const translations = {
  "en": {
    "home": "Home",
    "reviews": "Reviews",
    "gallery": "Gallery",
    "about": "About Imad",
    "book": "Book through your agency",
    "hero": "Explore Morocco with Confidence",
    "sub": "Discover what travelers say about traveling with Imad.",
    "trusted": "Your trusted driver",
    "years": "15 years on the road",
    "agency": "Works with trusted travel agencies",
    "description": "Professional, punctual, and focused on making your journey safe, comfortable, and memorable.",
    "safe": "Safe & comfortable trips",
    "flex": "Flexible & personalized service",
    "local": "Local insights & recommendations",
    "review": "Review summary",
    "count": "127 traveler reviews",
    "google": "Google Reviews",
    "trip": "Tripadvisor",
    "view": "View reviews",
    "social": "Find Imad on social media",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Reddit communities",
    "quora": "Quora",
    "scan": "Scan to see all reviews",
    "tagline": "People Places Better Together",
    "ready": "Benefit from 15 Years of Local Experience",
    "bottom": "Planning a trip to Morocco? Get free advice from Imad, a professional driver with over 15 years of experience in Moroccan tourism. Ask about destinations, routes, trusted travel agencies and their offers, or local tips — no charge and no obligation.",
    "free": "Ask Imad for Free Advice"
  },
  "fr": {
    "home": "Accueil",
    "reviews": "Avis",
    "gallery": "Galerie",
    "about": "À propos d’Imad",
    "book": "Réservez via votre agence",
    "hero": "Explorez le Maroc en toute confiance",
    "sub": "Découvrez ce que les voyageurs disent de leurs trajets avec Imad.",
    "trusted": "Votre chauffeur de confiance",
    "years": "15 ans d’expérience sur la route",
    "agency": "Travaille avec des agences de confiance",
    "description": "Professionnel et ponctuel, attentif à la sécurité, au confort et à la qualité de chaque trajet.",
    "safe": "Voyages sûrs et confortables",
    "flex": "Service flexible et personnalisé",
    "local": "Conseils et recommandations locaux",
    "review": "Résumé des avis",
    "count": "127 avis de voyageurs",
    "google": "Avis Google",
    "trip": "Tripadvisor",
    "view": "Voir les avis",
    "social": "Retrouvez Imad sur les réseaux",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Communautés Reddit",
    "quora": "Quora",
    "scan": "Scannez pour voir les avis",
    "tagline": "People Places Better Together",
    "ready": "Profitez de 15 ans d’expérience locale",
    "bottom": "Vous préparez un voyage au Maroc ? Profitez gratuitement des conseils d’Imad, chauffeur professionnel avec plus de 15 ans d’expérience dans le tourisme marocain. Destinations, itinéraires, agences de voyage fiables et leurs offres, ou conseils locaux — sans frais ni engagement.",
    "free": "Demander conseil gratuitement"
  },
  "he": {
    "home": "בית",
    "reviews": "ביקורות",
    "gallery": "גלריה",
    "about": "על עימאד",
    "book": "הזמנה דרך סוכנות הנסיעות",
    "hero": "גלו את מרוקו בביטחון ובנוחות",
    "sub": "גלו מה מטיילים מספרים על הנסיעות עם עימאד.",
    "trusted": "הנהג שאפשר לסמוך עליו",
    "years": "15 שנים בדרכים",
    "agency": "עובד עם סוכנויות נסיעות אמינות",
    "description": "מקצועי ודייקן, ומתמקד בנסיעה בטוחה, נוחה ובלתי נשכחת.",
    "safe": "נסיעות בטוחות ונוחות",
    "flex": "שירות גמיש ומותאם אישית",
    "local": "המלצות והיכרות מקומית",
    "review": "סיכום ביקורות",
    "count": "127 ביקורות מטיילים",
    "google": "ביקורות Google",
    "trip": "Tripadvisor",
    "view": "לצפייה בביקורות",
    "social": "מצאו את עימאד ברשתות",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "קהילות Reddit",
    "quora": "Quora",
    "scan": "סרקו לצפייה בכל הביקורות",
    "tagline": "People Places Better Together",
    "ready": "נהנים מ-15 שנות ניסיון מקומי",
    "bottom": "מתכננים טיול למרוקו? קבלו ייעוץ בחינם מעימאד, נהג מקצועי עם יותר מ-15 שנות ניסיון בתיירות במרוקו. שאלו על יעדים, מסלולים, סוכנויות נסיעות אמינות וההצעות שלהן, או טיפים מקומיים — ללא עלות וללא התחייבות.",
    "free": "קבלו ייעוץ חינם מעימאד"
  },
  "es": {
    "home": "Inicio",
    "reviews": "Opiniones",
    "gallery": "Galería",
    "about": "Sobre Imad",
    "book": "Reserva a través de tu agencia",
    "hero": "Explora Marruecos con confianza",
    "sub": "Descubre lo que dicen los viajeros sobre sus viajes con Imad.",
    "trusted": "Tu conductor de confianza",
    "years": "15 años en carretera",
    "agency": "Colabora con agencias de confianza",
    "description": "Profesional y puntual, centrado en que cada viaje sea seguro, cómodo y memorable.",
    "safe": "Viajes seguros y cómodos",
    "flex": "Servicio flexible y personalizado",
    "local": "Conocimiento y recomendaciones locales",
    "review": "Resumen de opiniones",
    "count": "127 opiniones de viajeros",
    "google": "Opiniones de Google",
    "trip": "Tripadvisor",
    "view": "Ver opiniones",
    "social": "Encuentra a Imad en redes sociales",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Comunidades de Reddit",
    "quora": "Quora",
    "scan": "Escanea para ver todas las opiniones",
    "tagline": "People Places Better Together",
    "ready": "Aprovecha 15 años de experiencia local",
    "bottom": "¿Planeas viajar a Marruecos? Recibe consejos gratuitos de Imad, conductor profesional con más de 15 años de experiencia en el turismo marroquí. Pregunta por destinos, rutas, agencias de confianza y sus ofertas, o consejos locales — sin coste ni compromiso.",
    "free": "Pide consejo gratis a Imad"
  },
  "nl": {
    "home": "Home",
    "reviews": "Beoordelingen",
    "gallery": "Galerij",
    "about": "Over Imad",
    "book": "Boek via uw reisbureau",
    "hero": "Ontdek Marokko met vertrouwen",
    "sub": "Ontdek wat reizigers vertellen over reizen met Imad.",
    "trusted": "Uw vertrouwde chauffeur",
    "years": "15 jaar onderweg",
    "agency": "Werkt samen met betrouwbare reisbureaus",
    "description": "Professioneel en punctueel, met aandacht voor veilige, comfortabele en bijzondere reizen.",
    "safe": "Veilige en comfortabele ritten",
    "flex": "Flexibele, persoonlijke service",
    "local": "Lokale kennis en aanbevelingen",
    "review": "Beoordelingsoverzicht",
    "count": "127 reizigersbeoordelingen",
    "google": "Google Reviews",
    "trip": "Tripadvisor",
    "view": "Bekijk reviews",
    "social": "Vind Imad op sociale media",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Reddit-gemeenschappen",
    "quora": "Quora",
    "scan": "Scan om alle reviews te bekijken",
    "tagline": "People Places Better Together",
    "ready": "Profiteer van 15 jaar lokale ervaring",
    "bottom": "Plant u een reis naar Marokko? Ontvang gratis advies van Imad, professioneel chauffeur met meer dan 15 jaar ervaring in het Marokkaanse toerisme. Vraag naar bestemmingen, routes, betrouwbare reisbureaus en hun aanbiedingen, of lokale tips — gratis en vrijblijvend.",
    "free": "Vraag Imad gratis om advies"
  },
  "zh": {
    "home": "首页",
    "reviews": "评价",
    "gallery": "相册",
    "about": "关于 Imad",
    "book": "通过您的旅行社预订",
    "hero": "安心探索摩洛哥",
    "sub": "看看旅行者如何评价与 Imad 同行的体验。",
    "trusted": "值得信赖的司机",
    "years": "15年行车经验",
    "agency": "与值得信赖的旅行社合作",
    "description": "专业、守时，致力于让您的旅程安全、舒适且难忘。",
    "safe": "安全舒适的旅程",
    "flex": "灵活且个性化的服务",
    "local": "当地见闻与推荐",
    "review": "评价摘要",
    "count": "127条旅行者评价",
    "google": "Google 评价",
    "trip": "Tripadvisor",
    "view": "查看评价",
    "social": "在社交媒体上找到 Imad",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Reddit 社区",
    "quora": "Quora",
    "scan": "扫码查看所有评价",
    "tagline": "People Places Better Together",
    "ready": "借助15年的本地旅游经验规划旅程",
    "bottom": "计划前往摩洛哥旅行？您可以免费向 Imad 咨询。他是一位拥有超过15年摩洛哥旅游行业经验的专业司机。欢迎询问目的地、路线、值得信赖的旅行社及其优惠，或当地旅行建议——完全免费，无需承诺。",
    "free": "免费咨询 Imad"  },
  "de": {
    "home": "Startseite",
    "reviews": "Bewertungen",
    "gallery": "Galerie",
    "about": "Über Imad",
    "book": "Über Ihr Reisebüro buchen",
    "hero": "Marokko sicher und entspannt entdecken",
    "sub": "Erfahren Sie, was Reisende über Fahrten mit Imad berichten.",
    "trusted": "Ihr zuverlässiger Fahrer",
    "years": "15 Jahre unterwegs",
    "agency": "Arbeitet mit vertrauenswürdigen Reiseagenturen",
    "description": "Professionell und pünktlich – für eine sichere, komfortable und unvergessliche Reise.",
    "safe": "Sichere und komfortable Fahrten",
    "flex": "Flexibler, persönlicher Service",
    "local": "Lokale Einblicke und Empfehlungen",
    "review": "Bewertungsübersicht",
    "count": "127 Reisebewertungen",
    "google": "Google-Bewertungen",
    "trip": "Tripadvisor",
    "view": "Bewertungen ansehen",
    "social": "Finden Sie Imad in sozialen Medien",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "tiktok": "TikTok",
    "reddit": "Reddit",
    "communities": "Reddit-Communities",
    "quora": "Quora",
    "scan": "Scannen, um alle Bewertungen zu sehen",
    "tagline": "People Places Better Together",
    "ready": "Profitieren Sie von 15 Jahren Ortskenntnis",
    "bottom": "Planen Sie eine Reise nach Marokko? Holen Sie sich kostenlose Tipps von Imad, einem professionellen Fahrer mit über 15 Jahren Erfahrung im marokkanischen Tourismus. Fragen Sie nach Reisezielen, Routen, vertrauenswürdigen Reiseagenturen und deren Angeboten oder lokalen Tipps — kostenlos und unverbindlich.",
    "free": "Imad kostenlos um Rat fragen"
  }
};
const whatsappUrl = "https://wa.me/212601026828";
const freeAdviceUrl = "https://wa.me/212601026828?text=" + encodeURIComponent("Hello Imad, I would like to ask you for free travel advice about Morocco.");
const siteUrl = "https://morocco-with-imad.pages.dev/";
let currentLanguage = localStorage.getItem('mwi-language') || 'en';


const socialPlatforms = [
  { key: 'facebook', icon: 'facebook', href: 'https://www.facebook.com/share/1AJMtzf9zK/' },
  { key: 'instagram', icon: 'instagram' },
  { key: 'tiktok', icon: 'tiktok' },
  { key: 'reddit', icon: 'reddit', href: 'https://www.reddit.com/u/touristVIP/s/o4DP9ckLvd' },
  { key: 'rednote', label: 'Rednote', icon: 'rednote', href: 'https://xhslink.com/m/8M8SlEGe4F8' },
  { key: 'quora', icon: 'quora' }
];

function brandIcon(name) {
  const icons = {
    google: '<svg viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>',
    tripadvisor: '<svg viewBox="0 0 48 48" role="img" aria-label="Tripadvisor"><path fill="#34E0A1" d="M4 15c6-7 13-9 20-7 7-2 14 0 20 7l-5 4c2 3 3 6 2 10-1 6-6 10-12 9-2 0-4-1-5-3-2 2-4 3-7 3-6 0-11-4-12-10-1-3 0-7 2-9l-3-4Z"/><circle cx="16" cy="25" r="8" fill="#fff"/><circle cx="32" cy="25" r="8" fill="#fff"/><circle cx="16" cy="25" r="4" fill="#263238"/><circle cx="32" cy="25" r="4" fill="#263238"/><circle cx="17.5" cy="23.5" r="1.4" fill="#fff"/><circle cx="33.5" cy="23.5" r="1.4" fill="#fff"/><path d="m22 32 2-3 2 3-2 2-2-2Z" fill="#263238"/></svg>',
    facebook: '<svg viewBox="0 0 32 32" role="img" aria-label="Facebook"><circle cx="16" cy="16" r="16" fill="#1877F2"/><path fill="#fff" d="M18.2 27V17.4h3.2l.5-3.8h-3.7v-2.4c0-1.1.3-1.8 1.9-1.8H22V6c-.8-.1-1.8-.2-2.9-.2-2.9 0-4.9 1.8-4.9 5.1v2.8H11v3.8h3.2V27h4Z"/></svg>',
    instagram: '<svg viewBox="0 0 32 32" role="img" aria-label="Instagram"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#FFB13D"/><stop offset=".48" stop-color="#E1306C"/><stop offset="1" stop-color="#833AB4"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#ig)"/><rect x="8" y="8" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="16" cy="16" r="4" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="23" cy="9.5" r="1.5" fill="#fff"/></svg>',
    tiktok: '<svg viewBox="0 0 32 32" role="img" aria-label="TikTok"><path fill="#25F4EE" d="M19 3h5c.2 3.3 2 5.4 5 6v5c-2.2 0-4.2-.7-6-2v10.1c0 5.2-3.8 8.9-9 8.9-4.7 0-8-3.4-8-7.8 0-5.2 4.3-8.7 10-8.1v5.2c-2.8-.7-4.7.5-4.7 2.8 0 1.5 1.2 2.6 2.8 2.6 2 0 3.4-1.4 3.4-3.8V3Z"/><path fill="#FE2C55" d="M17 1h5c.2 3.3 2 5.4 5 6v5c-2.2 0-4.2-.7-6-2v10.1c0 5.2-3.8 8.9-9 8.9-1.8 0-3.4-.5-4.7-1.4 1.1.4 2.2.6 3.4.6 5.2 0 9-3.7 9-8.9V9.2c1.8 1.3 3.8 2 6 2V8.5c-2.9-.6-4.8-2.6-5-5.5h-3.7V1Z"/><path fill="#111" d="M17 2h5c.2 3.3 2 5.4 5 6v3c-2.2 0-4.2-.7-6-2v10.1c0 5.2-3.8 8.9-9 8.9-1.3 0-2.5-.3-3.5-.8-1.1-1.2-1.7-2.8-1.7-4.6 0-5.2 4.3-8.7 10-8.1v5.2c-2.8-.7-4.7.5-4.7 2.8 0 .4.1.8.2 1.1 2.2.2 3.7-1.3 3.7-3.8V2Z"/></svg>',
    reddit: '<svg viewBox="0 0 32 32" role="img" aria-label="Reddit"><circle cx="16" cy="16" r="16" fill="#FF4500"/><path fill="#fff" d="m22.5 13.1 2.3-2.2a2.4 2.4 0 1 0-1.2-1.1l-2.8 1.4a12 12 0 0 0-4.8-1l1-4 3 .7a2 2 0 1 0 .3-1.4l-4-1-1.4 5.6a12 12 0 0 0-5.2 1.4l-2.8-1.5a2.4 2.4 0 1 0-.7 1.3l2.2 2.2a6.5 6.5 0 0 0-2 4.6c0 4 4.3 7.2 9.6 7.2s9.6-3.2 9.6-7.2a6.5 6.5 0 0 0-2.1-5Zm-12 4.2a1.6 1.6 0 1 1 3.2 0 1.6 1.6 0 0 1-3.2 0Zm9.5 4.1a6.3 6.3 0 0 1-8 0 .7.7 0 0 1 1-1 4.9 4.9 0 0 0 6 0 .7.7 0 1 1 1 1Zm-.7-2.5a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Z"/></svg>',
    rednote: '<svg viewBox="0 0 32 32" role="img" aria-label="Rednote"><rect width="32" height="32" rx="8" fill="#E53945"/><path d="M8 8h16v16H8z" fill="none" stroke="#fff" stroke-width="1.8" rx="2"/><path d="M11 13h10M11 17h7M11 21h10" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    quora: '<svg viewBox="0 0 32 32" role="img" aria-label="Quora"><rect width="32" height="32" rx="6" fill="#B92B27"/><path fill="#fff" d="M15.6 5.5c-6 0-10 4.5-10 10.6s4 10.5 10 10.5c2.4 0 4.5-.7 6.1-2l2 2.5h4.1l-4-4.8c1.2-1.7 1.9-3.8 1.9-6.2 0-6.1-4-10.6-10.1-10.6Zm0 3.3c3.5 0 5.6 2.9 5.6 7.3 0 1.1-.1 2.1-.4 3l-2.4-2.9h-4.1l4.3 5.2c-.8 1.3-1.8 2-3 2-3.5 0-5.6-2.9-5.6-7.3s2.1-7.3 5.6-7.3Z"/></svg>',
    kofi: '<svg viewBox="0 0 32 32" role="img" aria-label="Ko-fi"><rect width="32" height="32" rx="8" fill="#13C3FF"/><path fill="#fff" d="M7 9h16v11a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V9Zm16 3h2a3 3 0 0 1 0 6h-2v-3h2v-1h-2v-2Z"/><path fill="#FF5E5B" d="M15 13.2c1.8-2.2 5.2.2 0 4.4-5.2-4.2-1.8-6.6 0-4.4Z"/></svg>',
    patreon: '<svg viewBox="0 0 32 32" role="img" aria-label="Patreon"><rect width="32" height="32" rx="8" fill="#FF424D"/><circle cx="19" cy="11" r="6" fill="#fff"/><path fill="#fff" d="M6 5h4v22H6z"/></svg>'
  };
  return icons[name] || '';
}

function renderSocialLinks() {
  return socialPlatforms.map((platform) => {
    const label = platform.label || translations[currentLanguage][platform.key] || platform.key;
    return `
    <a class="social-link ${platform.href ? '' : 'social-link-disabled'}" href="${platform.href || '#'}" ${platform.href ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'} aria-label="${label}">
      <span class="social-icon">${brandIcon(platform.icon)}</span>
      <span class="social-name">${label}</span>
      <span class="social-action">View profile</span>
    </a>
  `;
  }).join('');
}

async function loadGalleryPhotos() {
  const grid = document.querySelector('#gallery-grid');
  const count = document.querySelector('#gallery-count');
  if (!grid) return;
  const baseNames = ["a","b","c","d","e","f","g","h","j","k","l","m","n"];
  const extensions = ["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"];
  const uploadedPhotos = await Promise.all(baseNames.map(async (name) => {
    for (const extension of extensions) {
      const src = "/gallery/" + name + "." + extension;
      try {
        const response = await fetch(src, { method: 'HEAD', cache: 'no-store' });
        if (response.ok) return { src, alt: "Morocco travel photo " + name, caption: "" };
      } catch (_) {}
    }
    return null;
  }));
  const photos = uploadedPhotos.filter(Boolean);
  try {
    const response = await fetch('/gallery/gallery.json', { cache: 'no-store' });
    if (response.ok) {
      const listed = await response.json();
      if (Array.isArray(listed)) {
        listed.forEach((photo) => {
          if (photo && typeof photo.src === "string" && photo.src.startsWith("/gallery/") && !photo.src.includes("..") && !photos.some((item) => item.src === photo.src)) photos.push(photo);
        });
      }
    }
  } catch (_) {}
  grid.replaceChildren();
  const oldControls = grid.parentElement.querySelector('.gallery-carousel-controls');
  if (oldControls) oldControls.remove();
  photos.forEach((photo) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-photo';
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = String(photo.alt || 'Morocco travel photo');
    img.loading = 'lazy';
    const caption = document.createElement('figcaption');
    caption.textContent = String(photo.caption || '');
    figure.append(img, caption);
    grid.append(figure);
  });
  if (photos.length === 0) {
    grid.innerHTML = '<div class="gallery-empty"><span class="gallery-empty-mark">✦</span><strong>Morocco in pictures</strong><p>Upload a.jpg, b.jpg, c.jpg… to public/gallery and they will appear here automatically.</p></div>';
  } else if (photos.length > 1) {
    grid.classList.add('is-carousel');
    const controls = document.createElement('div');
    controls.className = 'gallery-carousel-controls';
    controls.innerHTML = '<button type="button" class="gallery-arrow gallery-prev" aria-label="Previous photo">‹</button><div class="gallery-dots" aria-label="Choose a photo"></div><button type="button" class="gallery-arrow gallery-next" aria-label="Next photo">›</button>';
    grid.after(controls);
    const dots = controls.querySelector('.gallery-dots');
    let activeIndex = 0;
    const updateCarousel = () => {
      grid.style.transform = 'translateX(-' + (activeIndex * 100) + '%)';
      dots.querySelectorAll('button').forEach((dot, index) => {
        dot.classList.toggle('active', index === activeIndex);
        dot.setAttribute('aria-current', index === activeIndex ? 'true' : 'false');
      });
      controls.querySelector('.gallery-prev').disabled = activeIndex === 0;
      controls.querySelector('.gallery-next').disabled = activeIndex === photos.length - 1;
    };
    photos.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery-dot';
      dot.setAttribute('aria-label', 'Show photo ' + (index + 1));
      dot.addEventListener('click', () => { activeIndex = index; updateCarousel(); });
      dots.append(dot);
    });
    controls.querySelector('.gallery-prev').addEventListener('click', () => { activeIndex = Math.max(0, activeIndex - 1); updateCarousel(); });
    controls.querySelector('.gallery-next').addEventListener('click', () => { activeIndex = Math.min(photos.length - 1, activeIndex + 1); updateCarousel(); });
    let touchStartX = 0;
    grid.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    grid.addEventListener('touchend', (event) => {
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) {
        activeIndex = Math.max(0, Math.min(photos.length - 1, activeIndex + (delta < 0 ? 1 : -1)));
        updateCarousel();
      }
    }, { passive: true });
    updateCarousel();
  }
  if (count) count.textContent = photos.length + ' photos';
}

let heroSlideTimer = null;
function startHeroSlideshow() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  const heroImage = document.querySelector('.hero-image');
  if (!heroImage) return;
  const slides = [
    { src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/2b/6b/49/minivan-8-seats.jpg?h=900&s=1&w=1200', alt: 'Small tourist minivan for a private group transfer' },
    { src: 'https://irp-cdn.multiscreensite.com/0a74e014/dms3rep/multi/18.jpg', alt: 'Medium tourist minibus for group excursions in Morocco' },
    { src: 'https://daimlerbuses-mbngw.scene7.com/is/image/daimlerbusesmbngw/s-cc-hd-safety-EB31272%3A4x3?dpr=off&ts=1773915936095', alt: 'Modern Setra ComfortClass touring coach on a scenic coastal route' }
  ];
  slides.forEach((slide) => { const preload = new Image(); preload.src = slide.src; });
  let active = 0;
  heroSlideTimer = setInterval(() => {
    active = (active + 1) % slides.length;
    heroImage.classList.add('hero-image-fading');
    window.setTimeout(() => {
      heroImage.src = slides[active].src;
      heroImage.alt = slides[active].alt;
      heroImage.classList.remove('hero-image-fading');
    }, 420);
  }, 5600);
}

window.deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); window.deferredInstallPrompt = event; });
window.addEventListener('appinstalled', () => { window.deferredInstallPrompt = null; const button = document.querySelector('#install-button'); if (button) button.textContent = 'Installed'; });

function render() {
  const t = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'he' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', currentLanguage === 'he');
  document.title = 'Imad Travel Driver';
  document.querySelector('#app').innerHTML = `
    <div class="site">
      <header class="header">
        <a class="brand" href="#home"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 44 44"><path d="M4 31 17 9l8 13 6-8 9 17H4Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 35h28M16 28l5-7 5 7" fill="none" stroke="#d8b779" stroke-width="2.2" stroke-linecap="round"/><circle cx="22" cy="34" r="2" fill="#d8b779"/></svg></span><span>Morocco With Imad</span></a>
        <nav class="desktop-nav">
          <a href="#home">${t.home}</a>
          <a href="#reviews">${t.reviews}</a>
          <a href="#gallery">${t.gallery}</a>
          <a href="#about">${t.about}</a>
        </nav>
        <div class="header-actions">
          <select class="language-select" id="language" aria-label="Language">
            <option value="en">EN</option><option value="fr">FR</option><option value="he">HE</option>
            <option value="es">ES</option><option value="nl">NL</option><option value="zh">中文</option><option value="de">DE</option>
          </select>
          <button type="button" class="install-button header-install" id="install-button">Install</button>
          <a class="agency-button" href="${whatsappUrl}" target="_blank" rel="noopener">${t.book}</a>
          <button class="menu-button" id="menu-button" aria-label="Open navigation menu" aria-expanded="false">⋮</button>
        </div>
      </header>

      <main>
        <div class="layout" id="home">
          <div class="left-column">
            <section class="hero" id="gallery">
              <img class="hero-image" src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/2b/6b/49/minivan-8-seats.jpg?h=900&s=1&w=1200" alt="Small tourist minivan for a private group transfer">
              <div class="hero-shade"></div>
              <div class="hero-content">
                <h1>${t.hero}</h1>
              </div>
            </section>

            <section class="reviews-panel" id="reviews">
              <div class="panel-heading">${t.review}</div>
              <div class="rating-line"><strong>4.9 / 5</strong><span class="stars">★★★★★</span><small>${t.count}</small></div>
              <div class="review-platforms">
                <a class="review-platform" href="https://www.google.com/search?q=Tourist+VIP&stick=H4sIAAAAAAAA_-NgU1IxqDBKTU5Ntkw2tTRJNjI3TE6zAgqlWFpYJBkkJaZZWpgapy1i5Q7JLy3KLC5RCPMMAAAd_w6JNgAAAA&hl=en&mat=CbHxce0e3vJ6ElQB88OiL4vL30HA6R61zlQHaWd5z9yqovcK3-1eQZKG7ZcDFYfdD4PBLxlUWWjlQPDvPbNPbeJZR1MartZxUnVEfnuh12CvesLo5SJ6XDLURc8ouDU&authuser=0&ved=1t:350944" target="_blank" rel="noopener noreferrer">
                  <span class="platform-logo svg-logo">${brandIcon("google")}</span>
                  <span class="platform-info"><b>${t.google}</b><small><span class="mini-stars">★★★★★</span> 4.9</small></span>
                  <span class="view-link">${t.view} <i>›</i></span>
                </a>
                <a class="review-platform" href="https://www.tripadvisor.com/Profile/Guide11902226998" target="_blank" rel="noopener noreferrer">
                  <span class="platform-logo svg-logo trip-logo">${brandIcon("tripadvisor")}</span>
                  <span class="platform-info"><b>${t.trip}</b><small><span class="mini-stars">★★★★★</span> 5.0</small></span>
                  <span class="view-link">${t.view} <i>›</i></span>
                </a>
              </div>
            </section>

            <section class="social-panel">
              <h2>${t.social}</h2>
              <div class="social-grid">${renderSocialLinks()}</div>
            </section>
          </div>

          <aside class="right-column" id="about">
            <section class="gallery-card">
              <div class="gallery-heading">
                <div>
                  <span class="gallery-kicker">MOROCCO · THROUGH THE LENS</span>
                  <h2>${t.gallery}</h2>
                  <p>Moments, places and journeys across Morocco.</p>
                </div>
                <span class="gallery-count" id="gallery-count">0 photos</span>
              </div>
              <div class="gallery-grid" id="gallery-grid">
                <div class="gallery-empty"><span class="gallery-empty-mark">✦</span><strong>Morocco in pictures</strong><p>Photos will appear here as they are added to the gallery.</p></div>
              </div>
              <div class="card-support gallery-support support-panel">
                <div class="support-heading">
                  <span class="support-heart" aria-hidden="true">✦</span>
                  <div><span class="card-support-title">Support Imad</span><p>Help keep the journeys and local stories coming.</p></div>
                </div>
                <div class="support-links card-support-links">
                  <a class="support-link kofi-link" href="https://ko-fi.com/imadvan" target="_blank" rel="noopener noreferrer" aria-label="Support Imad on Ko-fi"><span class="support-icon">${brandIcon("kofi")}</span><span>Ko-fi</span></a>
                  <a class="support-link patreon-link" href="https://www.patreon.com/cw/MoroccoWithIMAD" target="_blank" rel="noopener noreferrer" aria-label="Patreon"><span class="support-icon">${brandIcon("patreon")}</span><span>Patreon</span></a>
                </div>
              </div>
            </section>
            <section class="qr-card">
              <p>${t.scan}</p>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=210x210&margin=8&data=${encodeURIComponent(siteUrl)}" alt="QR code to open Imad Travel Driver website" class="qr-image">
              <strong>Imad Travel Driver</strong>
              <small>${t.tagline}</small>
            </section>
          </aside>
        </div>

        <section class="bottom-banner">
          <div>
            <h2>${t.ready}</h2>
            <p>${t.bottom}</p>
            <div class="banner-actions"><a href="${freeAdviceUrl}" target="_blank" rel="noopener" class="agency-button banner-button">Ask Imad</a></div>
          </div>
          <span class="palm-decoration">♣</span>
        </section>
      </main>

      <footer class="footer"><span>Imad Travel Driver</span><span>Safe journeys. Brighter memories.</span></footer>
    </div>
  `;

  loadGalleryPhotos();
  startHeroSlideshow();

  const installButton = document.querySelector('#install-button');
  installButton?.addEventListener('click', async () => {
    if (window.deferredInstallPrompt) {
      window.deferredInstallPrompt.prompt();
      await window.deferredInstallPrompt.userChoice;
      window.deferredInstallPrompt = null;
    } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      alert('To install: tap Share in Safari, then choose Add to Home Screen.');
    } else {
      alert('To install: open your browser menu (⋮) and choose Install app or Add to Home screen.');
    }
  });

  const select = document.querySelector('#language');
  select.value = currentLanguage;
  select.addEventListener('change', (event) => {
    currentLanguage = event.target.value;
    localStorage.setItem('mwi-language', currentLanguage);
    render();
  });

  const menuButton = document.querySelector('#menu-button');
  menuButton?.addEventListener('click', () => {
    const nav = document.querySelector('.desktop-nav');
    const isOpen = nav?.classList.toggle('nav-open') || false;
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.desktop-nav a').forEach((link) => link.addEventListener('click', () => {
    document.querySelector('.desktop-nav')?.classList.remove('nav-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
}

if (!translations[currentLanguage]) currentLanguage = 'en';
render();


// Register the service worker so visitors can install the site and reopen its app shell.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.warn('Service worker registration failed:', error);
    });
  });
}
