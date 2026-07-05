export const collections = [
  {
    id: "turkmen",
    label: "Turkmen Culture",
    shortLabel: "Heritage",
    description: "Carpet reds, desert warmth, lyrical Turkmen phrases, and symbols made for modern streetwear."
  },
  {
    id: "tech",
    label: "Tech / IT",
    shortLabel: "Tech",
    description: "Developer humor, cloud-native confidence, and clean future-facing graphics."
  }
];

export const availableColors = ["Black", "White", "Navy", "Shark Grey", "Mustard", "Cream"];

const turkmenProducts = [
  {
    id: "yadadym",
    name: "Yadadym",
    folder: "yadadym",
    gallery: ["/media/yadadym/7.png", "/media/yadadym/8.png"],
    accent: "sand",
    description:
      "A minimal Turkmen phrase tee with a soft oversized fit, shown across different bodies and styling moods."
  },
  {
    id: "bizar-etme",
    name: "Bizar Etme",
    folder: "bizar_etme",
    gallery: ["/media/bizar_etme/9.png", "/media/bizar_etme/10.png"],
    accent: "heritage",
    description:
      "Quiet front typography with a familiar local attitude, designed for everyday oversized wear."
  },
  {
    id: "yurek",
    name: "Yurek",
    folder: "yurek",
    gallery: ["/media/yurek/16.png", "/media/yurek/17.png", "/media/yurek/18.png"],
    accent: "green",
    description:
      "A heart-forward cultural graphic about belonging, affection, and carrying home close to the body."
  },
  {
    id: "yurege-dushme",
    name: "Yurege Dushme",
    folder: "yurege_dushme",
    gallery: ["/media/yurege_dushme/21.png", "/media/yurege_dushme/22.png"],
    accent: "red",
    description:
      "Sharp minimal text with emotional bite, made for a clean black oversized silhouette."
  },
  {
    id: "garagoz",
    name: "Garagoz",
    folder: "garagoz",
    gallery: ["/media/garagoz/19.png", "/media/garagoz/20.png"],
    accent: "gold",
    description:
      "A subtle phrase piece that keeps the graphic restrained while letting the fit do the talking."
  },
  {
    id: "turkmen-girl",
    name: "Turkmen Girl",
    folder: "turkmen_girl",
    gallery: ["/media/turkmen_girl/23.png", "/media/turkmen_girl/24.png", "/media/turkmen_girl/25.png"],
    accent: "heritage",
    description:
      "An editorial culture print built around femininity, identity, and modern streetwear confidence."
  },
  {
    id: "ashyk",
    name: "Ashyk",
    folder: "ashyk",
    gallery: ["/media/ashyk/30.png", "/media/ashyk/31.png"],
    accent: "sand",
    description:
      "A tiny statement graphic for people who prefer their cultural references soft-spoken and personal."
  },
  {
    id: "map-girl",
    name: "Map Girl",
    folder: "map + girl",
    gallery: ["/media/map%20+%20girl/5.png", "/media/map%20+%20girl/6.png"],
    accent: "heritage",
    description:
      "A bold back-print concept blending Turkmen map energy with red cultural ornament and streetwear scale."
  },
  {
    id: "chay",
    name: "Chay",
    folder: "chay",
    gallery: ["/media/chay/26.png", "/media/chay/27.png", "/media/chay/28.png", "/media/chay/29.png"],
    accent: "gold",
    description:
      "A warm tea-inspired mini graphic that feels casual, nostalgic, and quietly social."
  },
  {
    id: "carpet-print-heart",
    name: "Carpet Print Heart",
    folder: "carpet_print_heart",
    gallery: ["/media/carpet_print_heart/11.png", "/media/carpet_print_heart/12.png", "/media/carpet_print_heart/13.png"],
    accent: "red",
    description:
      "A heart print textured with carpet language, shown in light and dark tee variations."
  },
  {
    id: "nagysh",
    name: "Nagysh",
    folder: "nagysh",
    gallery: ["/media/nagysh/14.png", "/media/nagysh/15.png"],
    accent: "green",
    description:
      "Traditional ornament placement reworked as an oversized black tee with confident asymmetry."
  }
].map((product) => ({
  ...product,
  collection: "turkmen",
  tag: "Turkmen Culture",
  image: product.gallery[0],
  colors: availableColors
}));

const techProducts = [
  {
    id: "deploy-your-dreams",
    name: "Deploy Your Dreams",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/32.png",
    accent: "blue",
    description:
      "A crisp developer tee for builders who turn late-night ideas into shipped reality."
  },
  {
    id: "404-normal-life",
    name: "404: Normal Life Not Found",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/33.png",
    accent: "violet",
    description:
      "For the beautifully offline, terminal-brained, bug-hunting version of you."
  },
  {
    id: "cloud-native-soul",
    name: "Cloud Native Soul",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/34.png",
    accent: "silver",
    description:
      "Minimal cloud glyphs and sharp typography for people who think in scalable systems."
  },
  {
    id: "debugging-my-destiny",
    name: "Debugging My Destiny",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/37.png",
    accent: "green",
    description:
      "A neon-coded graphic about fixing the code, the plan, and occasionally the entire life path."
  },
  {
    id: "code-coffee-chaos",
    name: "Code, Coffee, Chaos",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/38.png",
    accent: "blue",
    description:
      "High-energy typography for the caffeine-powered sprint from idea to merge."
  },
  {
    id: "ai-ate-my-homework",
    name: "AI Ate My Homework",
    collection: "tech",
    tag: "Tech / IT",
    image: "/media/tech/40.png",
    accent: "violet",
    description:
      "Playful, sharp, and a little too real for students, builders, and prompt experimenters."
  }
].map((product) => ({
  ...product,
  colors: availableColors
}));

export const products = [...turkmenProducts, ...techProducts];
