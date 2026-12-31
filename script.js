/* =========================================================
   CUSTOMIZE YOUR LETTER HERE
   Swap in your own image file paths (e.g., "photos/pic1.jpg")
   or image URLs, and edit the titles, captions, and text.
   ========================================================= */
const LETTER_CONFIG = {
  boxLidTitle: "Val 🍓",
  envelopeHeading: "open when you need a smile",
  letterTitle: "open when you need a smile",

  // Add as many photos as you'd like!
  // Replace `src` with your own image path like "images/my-photo.jpg"
  photos: [
    {
      src: "fav_m.jpeg",
      caption: "fav hangout :p",
      tilt: "-3deg"
    },
    {
      src: "fav_p.jpeg",
      caption: ":D",
      tilt: "2.5deg"
    }
  ],

  // Add or edit paragraphs for the body of your letter
  paragraphs: [
    "hey Val, first of all, take a deep breath and smile for me.",
    "Before the year ends I just wanted to tell you something, a dumb wish of mine has been to find a 4 leaf clover, and although I still haven't found one yet, I was able to find you.. I guess luck comes in different ways jajaja",
    "Maybe you didn't notice it, but you saved my year, I still think about Little Island and how you helped me open up about my grandma's passing, thank you. Finding you was being able to find myself again, and I'll always be thankful for that, you helped me smile again :D",
    "A short time was enough for you to become such an important person to me. I've enjoyed every hangout and every moment we've spent together, and getting to learn about you has been one of the best highlights of my year.",
    "Again, I'm really thankful for everything you've done for me, for every detail, for listening to me, and for staying even though my life was a complete mess. You saved me from the disaster that was consuming me, and somewhere along the way, I fell for you. I fell for the way you put your finger on your chin when you're thinking, for how you can put on a serious face in 0.2 seconds, for the way you see the world, for your laugh, for your smile, for the way you dance, for the way you don't give up, for how funny, random, mature, strong, and accepting you are, for everything that makes you, you. And you have no idea how scary and incredible this journey has been.",
    "Nowadays, another wish of mine is that you want to stay, that you don't get tired or bored of me, that you don't get scared by my intensity, and that you don't fear being with me (might of been more than one wish but you get the point :p). On my end, all I can offer is to keep wanting to learn about you, what you like, what you don't like, how you want to be approached on a bad day, how you'd like to be loved, and to always be someone you can lean on or ask for help.",
    "You have eyes and a smile that I'll never get tired of looking at.",
    "Happy early New Year, Val 🍓 — Juan"
  ]
};

/* =========================================================
   Cute SVG Placeholder Generator (used until you add your own photos)
   ========================================================= */
function createPlaceholderPolaroid(emoji, label, color1, color2) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="340" viewBox="0 0 400 340">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color1}" />
          <stop offset="100%" stop-color="${color2}" />
        </linearGradient>
      </defs>
      <rect width="400" height="340" fill="url(#bg)" />
      <circle cx="80" cy="70" r="28" fill="#ffffff" opacity="0.45" />
      <circle cx="330" cy="270" r="42" fill="#ffffff" opacity="0.4" />
      <text x="200" y="165" font-size="76" text-anchor="middle">${emoji}</text>
      <text x="200" y="235" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#9a6477" text-anchor="middle">${label}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* =========================================================
   Sprinkled Strawberries Background Generator
   ========================================================= */
function sprinkleStrawberries() {
  const field = document.getElementById("strawberry-field");
  const spots = [
    { top: "6%", left: "8%", size: 34, rot: -18, dur: 6.5 },
    { top: "14%", left: "84%", size: 38, rot: 22, dur: 7.2 },
    { top: "24%", left: "16%", size: 26, rot: 14, dur: 8.0 },
    { top: "30%", left: "90%", size: 30, rot: -24, dur: 6.8 },
    { top: "48%", left: "6%", size: 36, rot: 16, dur: 7.6 },
    { top: "56%", left: "92%", size: 32, rot: -15, dur: 6.4 },
    { top: "74%", left: "10%", size: 34, rot: -12, dur: 7.4 },
    { top: "82%", left: "84%", size: 38, rot: 20, dur: 8.2 },
    { top: "88%", left: "26%", size: 28, rot: 18, dur: 6.9 },
    { top: "10%", left: "48%", size: 24, rot: -10, dur: 7.8 },
    { top: "90%", left: "66%", size: 28, rot: -22, dur: 7.1 },
    { top: "42%", left: "82%", size: 24, rot: 12, dur: 8.4 }
  ];

  const berrySVG = `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Leaves -->
      <path d="M32 16 C24 8, 14 10, 18 18 C22 19, 28 19, 32 18Z" fill="#7fb883"/>
      <path d="M32 16 C40 8, 50 10, 46 18 C42 19, 36 19, 32 18Z" fill="#7fb883"/>
      <path d="M32 17 C28 7, 36 7, 32 17Z" fill="#639e68"/>
      <!-- Berry Body -->
      <path d="M16 24 C16 14, 48 14, 48 24 C48 40, 38 56, 32 58 C26 56, 16 40, 16 24Z" fill="#ff6b8b"/>
      <path d="M21 24 C21 18, 30 18, 28 28 C26 36, 22 34, 21 24Z" fill="#ff9bb2" opacity="0.55"/>
      <!-- Seeds -->
      <g fill="#fff0c9">
        <ellipse cx="26" cy="28" rx="1.5" ry="2.2" />
        <ellipse cx="36" cy="27" rx="1.5" ry="2.2" />
        <ellipse cx="31" cy="36" rx="1.5" ry="2.2" />
        <ellipse cx="24" cy="40" rx="1.5" ry="2.2" />
        <ellipse cx="39" cy="39" rx="1.5" ry="2.2" />
        <ellipse cx="32" cy="48" rx="1.5" ry="2.2" />
      </g>
    </svg>
  `;

  spots.forEach((s) => {
    const el = document.createElement("div");
    el.className = "strawberry-sprinkle";
    el.style.top = s.top;
    el.style.left = s.left;
    el.style.width = `${s.size}px`;
    el.style.height = `${s.size}px`;
    el.style.setProperty("--rot", `${s.rot}deg`);
    el.style.setProperty("--dur", `${s.dur}s`);
    el.innerHTML = berrySVG;
    field.appendChild(el);
  });
}

/* =========================================================
   Render Letter Content from LETTER_CONFIG
   ========================================================= */
function populateLetter() {
  document.getElementById("box-lid-title").textContent = LETTER_CONFIG.boxLidTitle;
  document.getElementById("envelope-heading").textContent = LETTER_CONFIG.envelopeHeading;
  document.getElementById("letter-title").textContent = LETTER_CONFIG.letterTitle;

  const gallery = document.getElementById("polaroid-gallery");
  gallery.innerHTML = "";

  LETTER_CONFIG.photos.forEach((photo) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--tilt", photo.tilt || "0deg");
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" />
      <div class="polaroid-caption">${photo.caption}</div>
    `;
    card.addEventListener("click", () => openLightbox(photo.src, photo.caption));
    gallery.appendChild(card);
  });

  const body = document.getElementById("letter-body");
  body.innerHTML = "";
  LETTER_CONFIG.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    body.appendChild(p);
  });
}

/* =========================================================
   Interactive Flow (Box -> Envelope -> Wax Seal -> Letter)
   ========================================================= */
const giftBox = document.getElementById("gift-box");
const ribbonWrap = document.getElementById("ribbon-wrap");
const miniEnvelope = document.getElementById("mini-envelope");
const stageHint = document.getElementById("stage-hint");
const closeBoxBtn = document.getElementById("close-box-btn");

const envelopeOverlay = document.getElementById("envelope-overlay");
const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("wax-seal");
const sealHint = document.getElementById("seal-hint");

const letterOverlay = document.getElementById("letter-overlay");
const tuckBtn = document.getElementById("tuck-btn");

const lightboxOverlay = document.getElementById("lightbox-overlay");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeLightboxBtn = document.getElementById("close-lightbox-btn");

let isBoxOpen = false;
let isAnimating = false;

function openBox() {
  if (isBoxOpen || isAnimating) return;
  isAnimating = true;

  // Step 1: Untie ribbon
  ribbonWrap.classList.add("untying");
  stageHint.textContent = "Opening your keepsake box...";

  // Step 2: Swing lid open in 3D
  setTimeout(() => {
    giftBox.classList.add("is-open");
    isBoxOpen = true;
    stageHint.textContent = "Tap the letter inside to read it";
    closeBoxBtn.classList.remove("hidden");
    isAnimating = false;
  }, 480);
}

function closeBox() {
  if (!isBoxOpen || isAnimating) return;
  isAnimating = true;
  closeBoxBtn.classList.add("hidden");
  giftBox.classList.remove("is-open");

  setTimeout(() => {
    ribbonWrap.classList.remove("untying");
    isBoxOpen = false;
    stageHint.textContent = "Tap the gift box to untie the ribbon";
    isAnimating = false;
  }, 650);
}

function showEnvelope() {
  envelope.classList.remove("is-opening");
  waxSeal.classList.remove("broken");
  sealHint.textContent = "Tap the wax seal to break it";
  envelopeOverlay.classList.remove("hidden");
  envelopeOverlay.setAttribute("aria-hidden", "false");
}

function openEnvelopeAnimation() {
  if (envelope.classList.contains("is-opening")) return;

  // Break wax seal, flip flap open, slide letter up
  waxSeal.classList.add("broken");
  envelope.classList.add("is-opening");
  sealHint.textContent = "Unfolding your letter...";

  // Transition into full letter view
  setTimeout(() => {
    envelopeOverlay.classList.add("hidden");
    envelopeOverlay.setAttribute("aria-hidden", "true");
    letterOverlay.classList.remove("hidden");
    letterOverlay.setAttribute("aria-hidden", "false");
  }, 1150);
}

function tuckLetterBack() {
  letterOverlay.classList.add("hidden");
  letterOverlay.setAttribute("aria-hidden", "true");
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightboxOverlay.classList.remove("hidden");
  lightboxOverlay.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightboxOverlay.classList.add("hidden");
  lightboxOverlay.setAttribute("aria-hidden", "true");
}

// Event Listeners
giftBox.addEventListener("click", (e) => {
  if (e.target.closest("#mini-envelope")) return;
  openBox();
});

giftBox.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && !isBoxOpen) {
    e.preventDefault();
    openBox();
  }
});

miniEnvelope.addEventListener("click", (e) => {
  e.stopPropagation();
  showEnvelope();
});

closeBoxBtn.addEventListener("click", closeBox);

envelope.addEventListener("click", openEnvelopeAnimation);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelopeAnimation();
  }
});

// Allow clicking outside the envelope to go back to the open box
envelopeOverlay.addEventListener("click", (e) => {
  if (e.target === envelopeOverlay && !envelope.classList.contains("is-opening")) {
    envelopeOverlay.classList.add("hidden");
    envelopeOverlay.setAttribute("aria-hidden", "true");
  }
});

tuckBtn.addEventListener("click", tuckLetterBack);
closeLightboxBtn.addEventListener("click", closeLightbox);
lightboxOverlay.addEventListener("click", (e) => {
  if (e.target === lightboxOverlay) closeLightbox();
});

// Initialize
sprinkleStrawberries();
populateLetter();
populateLetter();
