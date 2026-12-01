/**
 * Single source of truth for site copy and data.
 * Miriam can hand this file to a developer to update the site without touching layout.
 */

export const org = {
  name: "Stay Inspired Knowledge Is Power LLC",
  shortName: "Stay Inspired Knowledge Is Power",
  founder: "Miriam D. Rivera",
  verse:
    "Happy is the man who finds wisdom, and the man who gains understanding.",
  verseRef: "Proverbs 3:13",
  email: "love.inspiresfaith@gmail.com",
  region: "Indiana",
  credit: { label: "Edit Me Lo", href: "https://www.editmelo.com" },
  socials: [
    {
      label: "Facebook",
      icon: "facebook",
      href: "https://www.facebook.com/StayInspiredKnowledgeIsPower",
    },
    {
      label: "Instagram",
      icon: "instagram",
      href: "https://www.instagram.com/getfitwmiriam/",
    },
    {
      label: "TikTok",
      icon: "tiktok",
      href: "https://www.tiktok.com/@stay.inspiredllc",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/miriam-d-rivera-158a2b350/",
    },
  ] as const,
};

export const mission = {
  statement:
    "Stay Inspired Knowledge Is Power LLC promotes mental health, shares ways to break the stigma, and gives students and families real mental health and substance use resources — while inspiring people through art, fashion, design, inspirational quotes and motivational video.",
  pledge:
    "A portion of all proceeds goes into the William Rivera Memorial Scholarship Fund, helping high school, college and trade students pay for tuition and educational expenses.",
  vision:
    "My vision is fast-paced, forward-thinking, and fashion-centered at its core, and all of my products reflect these ideals.",
};

/** Ordered by the five service buckets, most important first. */
export const buckets = [
  {
    n: "Swag",
    title: "The collection",
    href: "/shop",
    blurb:
      "Shirts, aprons, tumblers and bracelets that start the conversation — and fund the scholarship.",
  },
  {
    n: "Speaking",
    title: "Miriam dr. Speaks",
    href: "/speaking",
    blurb:
      "Lived experience and a child welfare background, brought to schools and youth programs.",
  },
  {
    n: "Education",
    title: "Learn",
    href: "/learn",
    blurb:
      "How addiction happens, explained by a mother who lost her son to substance use.",
  },
  {
    n: "Scholarship",
    title: "William Rivera Memorial Fund",
    href: "/scholarship",
    blurb:
      "For students who grew up with a parent affected by mental illness or substance use.",
  },
  {
    n: "Resources",
    title: "Get help now",
    href: "/resources",
    blurb:
      "Crisis lines, provider search by ZIP code, and Indiana-specific support.",
  },
];

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "Shirts" | "Aprons" | "Drinkware" | "Bracelets" | "Home & Garden";
  image: string;
  note: string;
  featured?: boolean;
};

/* This year's collection. Deliberately not stamped with a year number — a
   hardcoded 2026 would quietly go stale every January. */
const collectionName = "Healing Through Music";

export const collection = {
  label: "This year's collection",
  name: collectionName,
  /* The home page line, worded by Lauren — keep the capitals, the comma and
     the emoji exactly as written. */
  homeLine: `Our Collection This Year Is, “${collectionName}.” 🎶💚`,
};

/* Shirt sizes. `value` is what travels to Square and onto Miriam's order
   ticket, so it has to stand alone: "S" would not say whether it is an adult
   or a youth shirt. `label` is only what the dropdown shows under its group. */
export const sizeGroups = [
  {
    group: "Adult",
    options: [
      { value: "Adult S", label: "S" },
      { value: "Adult M", label: "M" },
      { value: "Adult L", label: "L" },
      { value: "Adult XL", label: "XL" },
      { value: "Adult 2XL", label: "2XL" },
      { value: "Adult 3XL", label: "3XL" },
    ],
  },
  {
    group: "Youth",
    options: [
      { value: "Youth S", label: "S" },
      { value: "Youth M", label: "M" },
      { value: "Youth L", label: "L" },
      { value: "Youth XL", label: "XL" },
    ],
  },
  {
    group: "Baby & toddler",
    options: [
      { value: "Baby 0-3 months", label: "0-3 months" },
      { value: "Baby 3-6 months", label: "3-6 months" },
      { value: "Baby 6-12 months", label: "6-12 months" },
      { value: "2T", label: "2T" },
      { value: "3T", label: "3T" },
      { value: "4T", label: "4T" },
      { value: "5T", label: "5T" },
      { value: "6T", label: "6T" },
    ],
  },
] as const;

export const allSizes: string[] = sizeGroups.flatMap((g) =>
  g.options.map((o) => o.value),
);

/** Only shirts are sized; aprons, drinkware and bracelets are one-size. */
export function isSized(product: Product): boolean {
  return product.category === "Shirts";
}

/* Paint colour for the birdhouse. Miriam paints it in whatever colour the
   shopper types, so the choice rides to Square exactly the way a shirt size
   does — as the line's variation — and lands on her order ticket. Left blank,
   it ships as bare wood. */
export const PAINT_MAX = 40;
export const UNPAINTED = "Unpainted (natural wood)";
const PAINT_PREFIX = "Paint: ";

export function isPaintable(product: Product): boolean {
  return product.slug === "heart-fence-wood-birdhouse";
}

/** What the shopper typed, turned into the line's variation label. */
export function paintLabel(raw: string): string {
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  return clean ? PAINT_PREFIX + clean.slice(0, PAINT_MAX) : UNPAINTED;
}

/**
 * Checks a cart line's option — a shirt size, or a birdhouse paint colour —
 * against its product. Returns the option to keep, `undefined` for products
 * that take none, or `null` when the line cannot be fulfilled as sent.
 * The cart and the checkout route both call this, so they cannot disagree.
 */
export function lineOption(
  product: Product,
  raw: unknown,
): string | undefined | null {
  if (isSized(product)) {
    return typeof raw === "string" && allSizes.includes(raw) ? raw : null;
  }
  if (isPaintable(product)) {
    if (typeof raw !== "string") return null;
    return raw === UNPAINTED ||
      (raw.startsWith(PAINT_PREFIX) && paintLabel(raw.slice(PAINT_PREFIX.length)) === raw)
      ? raw
      : null;
  }
  return raw === undefined || raw === null || raw === "" ? undefined : null;
}

export const products: Product[] = [
  {
    slug: "mj-piano-keys-tee-white",
    name: "MJ Piano Keys Tee White",
    price: 25,
    category: "Shirts",
    image: "/products/piano-keys-tee-white.jpg",
    note: "A keyboard mid-run, notes coming off it.",
    featured: true,
  },
  {
    slug: "mj-piano-keys-tee-black",
    name: "MJ Piano Keys Tee Black",
    price: 25,
    category: "Shirts",
    image: "/products/piano-keys-tee-black.jpg",
    note: "The same keyboard, inverted.",
    featured: true,
  },
  {
    slug: "music-is-my-therapy",
    name: "Music Is My Therapy",
    price: 30,
    category: "Shirts",
    image: "/products/music-is-my-therapy.jpg",
    note: "The flagship. Four words most people have never said out loud.",
    featured: true,
  },
  {
    slug: "rock-out-tshirt",
    name: "Rock Out for Mental Health T-shirt",
    price: 30,
    category: "Shirts",
    image: "/products/rock-out-tshirt.jpg",
    note: "Front and back. Mental health matters, printed where people read it.",
    featured: true,
  },
  {
    slug: "music-healing-tee",
    name: "Music Healing Tee",
    price: 25,
    category: "Shirts",
    image: "/products/music-healing-tee.jpg",
    note: "Healing through music, on white.",
  },
  {
    slug: "winged-guitar-tee",
    name: "Winged Guitar Tee",
    price: 25,
    category: "Shirts",
    image: "/products/winged-guitar-tee.jpg",
    note: "Roses, wings and a guitar — the design people stop to ask about.",
    featured: true,
  },
  {
    slug: "music-tee-black",
    name: "Music Tee Black",
    price: 25,
    category: "Shirts",
    image: "/products/music-tee-black.jpg",
    note: "One note, clean and loud.",
  },
  {
    slug: "music-tee-white",
    name: "Music Tee White",
    price: 25,
    category: "Shirts",
    image: "/products/music-tee-white.jpg",
    note: "The same note, inverted.",
  },
  {
    slug: "black-on-black-music-note",
    name: "Black on Black Music Note",
    price: 25,
    category: "Shirts",
    image: "/products/black-on-black-music-note.jpg",
    note: "Texture on texture. Reads up close.",
  },
  {
    slug: "mental-health-apron",
    name: "Mental Health Apron",
    price: 25,
    category: "Aprons",
    image: "/products/mental-health-apron.jpg",
    note: "Red, black or blue. Built for people who feed a crowd.",
    featured: true,
  },
  {
    slug: "mental-health-bracelet",
    name: "Mental Health Bracelet",
    price: 5,
    category: "Bracelets",
    image: "/products/mental-health-bracelet.jpg",
    note: "Hope. Courage. Fight. Five dollars, worn every day.",
    featured: true,
  },
  {
    slug: "rock-out-tumbler",
    name: "Rock Out for Mental Health Tumbler",
    price: 25,
    category: "Drinkware",
    image: "/products/rock-out-tumbler.jpg",
    note: "Goes to work, to class, and to the conversation.",
    featured: true,
  },
  {
    slug: "heart-fence-wood-birdhouse",
    name: "Heart & Fence Wood Birdhouse",
    price: 20,
    category: "Home & Garden",
    image: "/products/heart-fence-birdhouse.jpg",
    note: "Heart-shaped door, picket fence, rope hanger. Comes with a small bag of bird feed.",
  },
];

/** Counted off `products` so the shop index cannot drift from the range. */
export const categories = (
  [
    { name: "Shirts", image: "/products/music-is-my-therapy.jpg" },
    { name: "Aprons", image: "/products/mental-health-apron.jpg" },
    { name: "Drinkware", image: "/products/rock-out-tumbler.jpg" },
    { name: "Bracelets", image: "/products/mental-health-bracelet.jpg" },
    { name: "Home & Garden", image: "/products/heart-fence-birdhouse.jpg" },
  ] as const
).map((c) => {
  const inCategory = products.filter((p) => p.category === c.name);
  return {
    ...c,
    count: inCategory.length,
    from: Math.min(...inCategory.map((p) => p.price)),
  };
});

/**
 * The founder section on /about. `bio` is Miriam's own biography, set
 * verbatim as she supplied it (21 Sep 2026) — do not edit or reword it.
 *
 * The four photos she sent included ABC's official Shark Tank cast image;
 * it is deliberately left out (the network's copyright, and beside her bio it
 * would imply she appeared on the show — she auditioned). It is parked in
 * private-assets/, not in the repo.
 */
export const founder = {
  eyebrow: "Meet the founder",
  name: "Miriam D. Rivera",
  bio: [
    "Miriam D. Rivera is a social worker, mental health advocate, entrepreneur, and mental health speaker dedicated to inspiring others and creating positive change.",
    "She currently works in Child Welfare, where she supports Foster Youth helping them find supportive connections. Miriam is continuing her education in a Master of Social Work (MSW) program and has successfully completed 24 graduate credits toward her degree.",
    "Her passion for mental health advocacy and entrepreneurship led her to establish Stay Inspired Knowledge Is Power, LLC, a purpose-driven brand that uses inspirational merchandise, education, and mental health awareness to encourage others to break the stigma surrounding mental health.",
    "In 2023, Miriam auditioned for ABC’s Shark Tank, an experience that strengthened her entrepreneurial journey and determination to grow a business rooted in purpose and impact. Through her professional work, education, advocacy, and entrepreneurship, Miriam remains committed to empowering others, promoting mental wellness, and reminding people that knowledge, inspiration, and perseverance can create meaningful change.",
  ],
  photos: {
    castingCall: {
      src: "/photos/miriam/miriam-shark-tank-casting-call.jpg",
      alt: "Miriam D. Rivera beside the Shark Tank casting call sign",
      label: "Shark Tank casting call, 2023",
    },
    event: {
      src: "/photos/miriam/miriam-break-the-stigma-event.jpg",
      alt: "Miriam at an outdoor community event, holding a Break the Stigma shirt and tumbler",
      label: "Break the stigma",
    },
    /* Cropped from a WRTV broadcast still to remove burned-in captions, the
       ticker and the ad; the uncropped original is in private-assets/. */
    press: {
      src: "/photos/miriam/miriam-wrtv-interview.jpg",
      alt: "Miriam pitching her merchandise at a table, filmed by WRTV",
      label: "On WRTV Indianapolis",
    },
  },
};

/**
 * The memorial section on /about.
 *
 * `copy` is Miriam's own words, supplied 10 Sep 2026 and set verbatim,
 * green heart included — do not edit or reword it. Nothing here invents
 * anything about William beyond what she wrote and what the photographs show.
 */
export const william = {
  name: "William Rivera",
  eyebrow: "In memory",
  heading: "In his daughter's words",
  /* Miriam's own words, supplied 10 Sep 2026. Verbatim — do not edit, and
     keep the green heart: she asked for it specifically. */
  copy: [
    "My dad, William Rivera, was a loving father whose life and legacy continue to inspire our family. Although he passed away in 2016, the memories, lessons, and love he gave us remain in our hearts every day. His journey inspired me to create the William Rivera Memorial Scholarship Fund, helping students pursue their educational dreams. Through this scholarship, his legacy continues to live on by bringing hope, opportunity, and support to others. 💚",
  ],
  /* Stacked in the left column; the pair fills the height of the collage. */
  lead: [
    {
      src: "/photos/william/william-at-work.jpg",
      alt: "William Rivera at work, seated in uniform",
      position: "center",
    },
    {
      src: "/photos/william/family-portrait.jpg",
      alt: "A Rivera family portrait",
      position: "center",
    },
  ],
  /* The collage on the right. */
  grid: [
    {
      src: "/photos/william/william-chef-clipping.jpg",
      alt: "William Rivera in chef's whites, in a newspaper clipping",
      position: "top",
    },
    {
      src: "/photos/william/william-kitchen.jpg",
      alt: "William Rivera in a kitchen with family",
      position: "center",
    },
    {
      src: "/photos/william/william-at-home.jpg",
      alt: "William Rivera at home",
      position: "center",
    },
    {
      src: "/photos/william/william-young.jpg",
      alt: "William Rivera as a young man",
      position: "center",
    },
    {
      src: "/photos/william/miriam-and-children-memorial-tees.jpg",
      alt: "Miriam with her children, all wearing shirts in memory of William",
      position: "center",
    },
    {
      src: "/photos/william/graveside.jpg",
      alt: "The Rivera family gathered at William's graveside",
      position: "center",
    },
  ],
};
export const speaking = {
  brand: "Miriam dr. Speaks",
  tagline: "Positivity in Practice. Mental Health in Focus.",
  /* Her own words, from the bookmark she hands out at engagements. */
  mission:
    "Empowering youth ages 12–18 by teaching mental health awareness and equipping them with evidence-informed tools to practice positivity, strengthen resilience, and improve overall well-being.",
  closing: "Let's work together to empower youth and create lasting impact.",
  entity: "Miriam dr. Speaks, LLC",
  email: "miriamdr.speaks@gmail.com",
  phone: "317-912-5815",
  phoneHref: "+13179125815",
  /* Miriam takes booking requests through this form rather than by email. */
  bookingForm:
    "https://docs.google.com/forms/d/e/1FAIpQLScBgxFBDrOHV3Htczq8dN1kD2Jyx5bAI9e624mGa8TJml2aiw/viewform?usp=header",
  lede: "Miriam talks to students about mental illness and substance use the way almost no one does — as the family member, not the textbook.",
  status: "Now booking first engagements for the 2026–27 school year.",
  credibility: [
    {
      label: "Lived experience",
      body: "Miriam speaks as a daughter, about what mental illness and addiction actually look like inside a home. Students recognize it immediately.",
    },
    {
      label: "Child welfare background",
      body: "Years of work in Indiana child welfare shape how she talks to young people, and to the adults responsible for them.",
    },
    {
      label: "She built something with it",
      body: "The talk is not where it ends. Miriam turned the same story into a company, a clothing line and a scholarship that has already paid a student's way — students can see the difference between advice and evidence.",
    },
  ],
  /* The four she names on the bookmark, in her order. */
  audiences: [
    "School visits",
    "After school programs",
    "Workshops",
    "Summer camps",
  ],
  topics: [
    {
      title: "How addiction happens",
      body: "What the brain is actually doing, why willpower is the wrong frame, and how a family ends up here.",
    },
    {
      title: "Breaking the stigma out loud",
      body: "The language that keeps people silent, and practical ways students and staff can change it this week.",
    },
    {
      title: "Growing up with a parent who is struggling",
      body: "For the students carrying something heavy at home, and the adults who want to help but don't know what to say.",
    },
    {
      title: "Turning grief into purpose",
      body: "How a memorial scholarship, a clothing line and a message came out of the worst thing that ever happened.",
    },
  ],
};

export const education = {
  videoId: "HDfSx_Q7_Yk",
  videoTitle: "How Addiction Happens",
  lede: "Start here. One video, made by a mother who lost her son to substance use, for families trying to understand what they are looking at.",
  points: [
    {
      label: "Addiction is not a character flaw",
      body: "It changes how the brain values reward, risk and relief. Understanding the mechanism is what makes it possible to respond instead of blame.",
    },
    {
      label: "Stigma is the reason people wait",
      body: "Most families lose time to shame before they lose it to the illness. Naming it plainly is the first intervention.",
    },
    {
      label: "Families need scripts, not slogans",
      body: "What to say, who to call, what to expect. That is the gap this material is built to close.",
    },
  ],
};

/* Donations by Zelle, published at Miriam's request on 14 Sep 2026. The QR
   decodes to exactly this name and email, so keep all three in step — if the
   receiving account ever changes, replace the image as well as the text. */
export const zelle = {
  email: "love.inspiresfaith@gmail.com",
  displayName: "STAY KNOWLEDGEISPOWERLLC",
  qr: "/donate/zelle-qr.png",
};

export const scholarship = {
  name: "William Rivera Memorial Scholarship Fund",
  award: 600,
  recipientsToDate: 1,
  lede: "The fund exists so that a student whose parent lives with mental illness or substance use disorder does not lose their education to it too.",
  eligibility: [
    "Currently enrolled or accepted at a high school, college, university or trade program",
    "Has a parent diagnosed with a mental illness or a substance use disorder",
    "Applying toward tuition or documented educational expenses",
  ],
  use: [
    "Tuition",
    "Books and course materials",
    "Tools, equipment and program fees",
    "Testing and certification costs",
  ],
};

export type ResourceGroup = {
  id: string;
  title: string;
  blurb: string;
  items: { name: string; detail: string; href?: string; tel?: string }[];
};

export const resourceGroups: ResourceGroup[] = [
  {
    id: "crisis",
    title: "If this is a crisis",
    blurb:
      "Free, confidential, 24 hours a day. You do not need a diagnosis to call.",
    items: [
      {
        name: "988 Suicide & Crisis Lifeline",
        detail: "Call or text 988. Chat at 988lifeline.org.",
        href: "https://988lifeline.org/",
        tel: "988",
      },
      {
        name: "Crisis Text Line",
        detail: "Text HOME to 741741 to reach a trained crisis counselor.",
        href: "https://www.crisistextline.org/",
        tel: "741741",
      },
      {
        name: "SAMHSA National Helpline",
        detail:
          "1-800-662-HELP (4357). Treatment referral and information, in English and Spanish.",
        href: "https://www.samhsa.gov/find-help/national-helpline",
        tel: "18006624357",
      },
      {
        name: "Veterans Crisis Line",
        detail: "Dial 988 then press 1, or text 838255.",
        href: "https://www.veteranscrisisline.net/",
      },
    ],
  },
  {
    id: "find-care",
    title: "Find treatment and providers",
    blurb:
      "Search by ZIP code for mental health and substance use care near you.",
    items: [
      {
        name: "FindTreatment.gov",
        detail:
          "SAMHSA's official locator for substance use and mental health treatment facilities.",
        href: "https://findtreatment.gov/",
      },
      {
        name: "FindSupport.gov",
        detail:
          "A guided walkthrough for people who are not sure what kind of help they need yet.",
        href: "https://www.findsupport.gov/",
      },
      {
        name: "NIMH Help for Mental Illnesses",
        detail:
          "How to find a provider, what to ask, and what to expect from treatment.",
        href: "https://www.nimh.nih.gov/health/find-help",
      },
      {
        name: "Mental Health America screening tools",
        detail:
          "Free, anonymous screenings for depression, anxiety, and more — a place to start before an appointment.",
        href: "https://screening.mhanational.org/screening-tools/",
      },
    ],
  },
  {
    id: "indiana",
    title: "Indiana support",
    blurb: "State and local help for Hoosier families.",
    items: [
      {
        name: "Indiana 211",
        detail:
          "Dial 211 for local help with treatment, food, housing, utilities and childcare.",
        href: "https://www.in.gov/211/",
        tel: "211",
      },
      {
        name: "Be Well Indiana",
        detail:
          "Indiana's mental wellness hub, including crisis resources and local services.",
        href: "https://bewellindiana.com/",
      },
      {
        name: "Indiana Division of Mental Health and Addiction",
        detail:
          "State-funded treatment programs, community mental health centers and recovery services.",
        href: "https://www.in.gov/fssa/dmha/",
      },
      {
        name: "NextLevel Recovery Indiana",
        detail:
          "Indiana's substance use response, including naloxone access and treatment locators.",
        href: "https://www.in.gov/recovery/",
      },
    ],
  },
  {
    id: "families",
    title: "For families and young people",
    blurb:
      "Support built specifically for the people around someone who is struggling.",
    items: [
      {
        name: "NAMI HelpLine",
        detail:
          "1-800-950-NAMI (6264), or text 62640. Peer support and navigation for families.",
        href: "https://www.nami.org/help",
        tel: "18009506264",
      },
      {
        name: "NACoA — National Association for Children of Addiction",
        detail:
          "Resources written for kids and teens with a parent affected by addiction.",
        href: "https://nacoa.org/",
      },
      {
        name: "Alateen and Al-Anon",
        detail:
          "Peer meetings for young people and family members affected by someone else's drinking.",
        href: "https://al-anon.org/newcomers/teen-corner-alateen/",
      },
      {
        name: "SAMHSA — Talking with your child",
        detail:
          "Age-by-age guidance for conversations about alcohol and other drugs.",
        href: "https://www.samhsa.gov/talk-they-hear-you",
      },
    ],
  },
];

/* Logo is used with permission and shown unaltered, on a light ground —
   the wordmark is near-black and would disappear on the site's dark sections. */
export const partners = {
  eyebrow: "Proud supporting partner",
  note: "Stay Inspired Knowledge Is Power is proud to count the Indianapolis Urban League among its supporting partners.",
  list: [
    {
      name: "Indianapolis Urban League",
      logo: "/partners/indianapolis-urban-league.png",
      width: 250,
      height: 88,
      href: "https://indplsul.org/",
    },
  ],
};

export const nav = [
  { label: "Shop", href: "/shop" },
  { label: "Speaking", href: "/speaking" },
  { label: "Learn", href: "/learn" },
  { label: "Scholarship", href: "/scholarship" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];
