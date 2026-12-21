/**
 * ---------------------------------------------------------------------------
 * TOP TIER MOBILE DETAILING — SITE CONTENT
 * ---------------------------------------------------------------------------
 * Everything a non-developer is likely to change lives in this file:
 * contact details, services, pricing placeholders, gallery images, service
 * areas and company copy.
 *
 * Values left as empty strings ("") are not shown as real contact details.
 * Buttons that depend on them are shown in a clearly disabled "coming soon"
 * state until the owner supplies the real information.
 * ---------------------------------------------------------------------------
 */

export type GalleryCategory = 'exterior' | 'interior' | 'details';

export interface Service {
  id: string;
  /** Number shown in the layout (01–06). */
  index: string;
  name: string;
  description: string;
  longDescription: string;
  includes: string[];
  /** Short, plain-language description of the vehicle or situation this service suits. */
  bestFor: string;
  /** Customer benefits, grounded in the service description. */
  benefits: string[];
  note?: string;
  /** Optional starting price, e.g. "$149". Leave null to show "Pricing on request". */
  priceFrom: string | null;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  alt: string;
  /** Natural pixel size of the image file, used for the aspect ratio and width/height attributes. */
  width: number;
  height: number;
}

export interface ServiceArea {
  name: string;
  primary?: boolean;
  /** Stylised map position (viewBox 0 0 600 520). */
  x: number;
  y: number;
  labelDx?: number;
  labelDy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

export const site = {
  name: 'Top Tier Mobile Detailing',
  city: 'Temecula',
  state: 'California',
  /** Temporary production URL (Vercel). Update to the owner's real domain later (also index.html, robots.txt, sitemap.xml). */
  siteUrl: 'https://top-tiermobile-detailing.vercel.app',

  /* ---------------------------------------------------------------------
   * CONTACT DETAILS — verified with the owner.
   * phone: digits with country code, used for click-to-call.
   * email stays '' until the owner provides a real address (never invented).
   * ------------------------------------------------------------------- */
  contact: {
    phone: '+19518233207',
    phoneDisplay: '(951) 823-3207',
    email: '',
  },

  /* ---------------------------------------------------------------------
   * VERIFIED GOOGLE BUSINESS PROFILE — provided by the owner.
   * The rating, review count and reviews are never hard-coded: they come from
   * /api/google-reviews (official Google Places API (New)) using google.placeId.
   * google.listingUrl is the public listing link used in the reviews fallback,
   * bookmarks and structured data. Keep api/google-reviews.js in sync.
   * ------------------------------------------------------------------- */
  google: {
    placeId: 'ChIJH8J78Fqwb60RLlrnLu8R71Q',
    /** Listing name supplied by the owner; replaced by the live Places API name when available. */
    listingName: 'Top Tier Mobile Detail',
    listingUrl: 'https://maps.app.goo.gl/k3QCmxmWUvHZunGaA',
    writeReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJH8J78Fqwb60RLlrnLu8R71Q',
  },

  /* ---------------------------------------------------------------------
   * SOCIAL PROFILES — add the full profile URL only after the owner confirms
   * the exact, business-owned account. Leave '' while it is unknown: the
   * connection stays hidden / "coming soon" and nothing is guessed.
   * Google Business Profile: site.social.profiles[google] stays '' so the
   * Google icon appears in the header/footer only when /api/google-reviews
   * returns the verified listing. Verified URLs must also be added to
   * "sameAs" in index.html (Instagram and the Google Maps listing are there).
   * ------------------------------------------------------------------- */
  social: {
    pendingLabel: 'Social profiles coming soon',
    profiles: [
      { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/top.tier.mobiledetailing/' },
      { id: 'facebook', label: 'Facebook', url: '' },
      { id: 'tiktok', label: 'TikTok', url: '' },
      { id: 'google', label: 'Google Business Profile', url: '' },
      { id: 'youtube', label: 'YouTube', url: '' },
    ] satisfies { id: 'instagram' | 'facebook' | 'tiktok' | 'google' | 'youtube'; label: string; url: string }[],
  },

  nav: [
    { label: 'Home', href: '#top' },
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#work' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Temecula, California — Mobile Detailing',
    titleLineOne: 'Detailing.',
    titleLineTwo: 'At Your Door.',
    supporting: "Interior & Exterior Detailing. Wherever You're Parked.",
    description:
      'We bring the equipment, products and careful process to your home or workplace — so your vehicle gets a proper detail without a trip to a shop.',
    videoDesktop: '/media/video/hero-detailing-1080.mp4',
    videoMobile: '/media/video/hero-detailing-720.mp4',
    poster: '/media/video/hero-detailing-poster.jpg',
    /** Frames from the same film. They crossfade while the video loads and when autoplay is blocked. */
    stills: [
      '/media/video/hero-detailing-still-1.webp',
      '/media/video/hero-detailing-still-2.webp',
      '/media/video/hero-detailing-still-3.webp',
      '/media/video/hero-detailing-still-4.webp',
    ],
  },

  intro: {
    eyebrow: 'The Top Tier Standard',
    titleLineOne: 'More Than a Clean Car.',
    titleLineTwo: "It's a Standard.",
    body:
      'Top Tier Mobile Detailing was built on a simple idea: proper vehicle care should be convenient, personal and done right. We bring the equipment, products and focus to your driveway — and give every vehicle the same careful attention.',
  },

  values: [
    {
      index: '01',
      title: 'Attention to Detail',
      text: "We work panel by panel, seam by seam — the parts you notice and the parts you don't.",
    },
    {
      index: '02',
      title: 'Mobile Convenience',
      text: 'Everything needed for the detail arrives with us, at your home or workplace.',
    },
    {
      index: '03',
      title: 'Quality-Focused Service',
      text: 'Careful technique and products chosen for each surface, from paint and glass to leather.',
    },
    {
      index: '04',
      title: 'Customer Experience',
      text: 'Straightforward communication, clear answers and a finish you are glad to get back into.',
    },
  ],

  services: [
    {
      id: 'exterior-detailing',
      index: '01',
      name: 'Exterior Detailing',
      description:
        'A careful hand wash and exterior detail that brings back depth to the paint and leaves the wheels, glass and trim sharp.',
      longDescription:
        'Exterior detailing starts with a snow foam pre-soak to loosen road film, then a contact-safe hand wash, panel by panel. Wheels, tires, glass and trim each get their own attention, so the finished result looks sharp from every angle.',
      includes: [
        'Snow foam pre-soak and gentle rinse',
        'Contact-safe hand wash of all painted surfaces',
        'Wheels, tires, and wheel wells cleaned',
        'Bug, tar, and light road spot treatment',
        'Streak-free exterior glass',
        'Tire dressing and trim finish',
      ],
      bestFor: 'Maintained vehicles that need a sharper, cleaner exterior.',
      benefits: [
        'Brings back depth and gloss to the paint',
        'Clean wheels, tires, glass and trim',
        'Done at your home or workplace',
      ],
      note: 'Vehicle size and condition affect the time and price. We confirm the scope and cost with you before we start.',
      priceFrom: null,
      image: '/media/images/service-exterior-detailing-foam-wash-temecula.webp',
      imageAlt: 'A black sports car covered in thick snow foam during an exterior mobile detailing wash.',
    },
    {
      id: 'interior-detailing',
      index: '02',
      name: 'Interior Detailing',
      description:
        'A deep cabin clean that lifts dust, dirt and daily wear from the surfaces you touch most, leaving the interior fresh again.',
      longDescription:
        'Daily driving leaves its mark on the places you touch most: steering wheel, door handles, console, carpets and vents. We work through the cabin in order and use products matched to each material — leather, fabric, plastic and glass — so nothing is left sticky, oily or overlooked.',
      includes: [
        'Full vacuum of carpets, seats, boot, and crevices',
        'Dashboard, console, and door panels cleaned',
        'Leather or fabric seats cleaned and conditioned',
        'Air vents, cup holders, and switches detailed',
        'Interior glass cleaned streak-free',
        'Light stain treatment as needed',
      ],
      bestFor: 'Cars with dusty cabins, marked touchpoints or everyday buildup.',
      benefits: [
        'Lifts dust and daily wear from the surfaces you touch most',
        'Products matched to leather, fabric, plastic and glass',
        'A fresher, more comfortable cabin to get back into',
      ],
      note: 'Heavy stains, pet hair and odour treatment may need extra time and care. We will advise you before we begin.',
      priceFrom: null,
      image: '/media/images/service-interior-detailing-cabin-cleaning-temecula.webp',
      imageAlt: 'Clean black and light leather interior of a BMW with a detailed steering wheel, dashboard and centre console.',
    },
    {
      id: 'full-detailing',
      index: '03',
      name: 'Full Interior & Exterior Detailing',
      description:
        'The complete Top Tier appointment. Inside and out, detailed in one visit at your home or workplace.',
      longDescription:
        'Our most complete single-visit service combines the full exterior and interior details in one appointment. It suits a vehicle that has not been detailed in a while, a recent purchase, or a car you are preparing to sell. We finish with a walkaround together so you can see exactly what was done.',
      includes: [
        'Everything in Exterior Detailing',
        'Everything in Interior Detailing',
        'Snow foam pre-soak and contact-safe hand wash',
        'Wheels, tires, glass, and trim finished',
        'Full cabin deep clean and vacuum',
        'Final inspection with you before we pack up',
      ],
      bestFor: 'Cars that have not been detailed in a while, recent purchases or pre-sale preparation.',
      benefits: [
        'Complete inside-and-out detail in one visit',
        'Exterior wash plus a full cabin deep clean',
        'Final walkaround together before we pack up',
      ],
      note: 'This service takes the most time. We confirm your time window when we confirm the booking.',
      priceFrom: null,
      image: '/media/images/service-full-interior-exterior-detailing-temecula.webp',
      imageAlt: 'A luxury coupe fully covered in white snow foam during a full interior and exterior detailing appointment.',
    },
    {
      id: 'paint-enhancement',
      index: '04',
      name: 'Paint Enhancement',
      description:
        'A machine polish that reduces light swirls and haze, sharpening reflections and bringing back depth and gloss.',
      longDescription:
        'Washing, weather, and daily driving leave fine swirl marks and dullness in clear coat. Paint enhancement uses a machine polisher and a measured, single-stage approach to clean up the finish, deepen colour, and improve gloss. It is the right choice when you want a noticeably sharper finish without committing to a full multi-stage correction.',
      includes: [
        'Paint decontamination and clay treatment',
        'Test panel to confirm the right polish and pad',
        'Single-stage machine polish',
        'Reduction of light swirl marks and haze',
        'Gloss and reflection enhancement',
        'Panel wipe and final inspection under proper lighting',
      ],
      bestFor: 'Paint that is in good condition but looks dull or lightly swirled.',
      benefits: [
        'Reduces light swirl marks and haze',
        'Sharper reflections and deeper colour',
        'A measured, single-stage machine polish',
      ],
      note: 'Paint condition varies from vehicle to vehicle. After inspecting your car, we will recommend the level of work it actually needs.',
      priceFrom: null,
      image: '/media/images/service-paint-enhancement-machine-polishing-temecula.webp',
      imageAlt: 'Gloved hands guiding a dual-action polisher across glossy dark paint in a detailing studio.',
    },
    {
      id: 'ceramic-coating',
      index: '05',
      name: 'Ceramic Coating',
      description:
        'A protective ceramic layer that bonds to your paint for deeper gloss, easier washing and added protection from the elements.',
      longDescription:
        'Ceramic coating forms a hard, water-repellent layer on top of prepared paint, helping to repel water and contaminants while adding depth to the finish. The finish depends on the preparation: we decontaminate and prepare the paint first, apply the coating in a shaded, controlled space, and walk you through simple aftercare.',
      includes: [
        'Thorough wash and paint decontamination',
        'Paint preparation and polish as required',
        'Panel wipe before application',
        'Professional ceramic coating applied to prepared surfaces',
        'Curing guidance and aftercare instructions',
        'Follow-up advice on safe washing',
      ],
      bestFor: 'Drivers who want added protection and easier washing for prepared paint.',
      benefits: [
        'Deeper gloss and easier washing',
        'Water-repellent layer on prepared paint',
        'Aftercare guidance to protect the finish',
      ],
      note: 'Coating options and durability vary. We will recommend the right package after inspecting your vehicle and its paint.',
      priceFrom: null,
      image: '/media/images/service-ceramic-coating-application-temecula.webp',
      imageAlt: 'Water beading tightly on the glossy black bonnet of a freshly ceramic coated car.',
    },
    {
      id: 'maintenance-detailing',
      index: '06',
      name: 'Maintenance Detailing',
      description:
        'A recurring wash and interior refresh that keeps your vehicle looking its best between full details.',
      longDescription:
        'A car looks its best when care is consistent. Maintenance detailing is a lighter, recurring service for vehicles we already look after: a safe foam wash, wheel and tire clean, a quick interior refresh and a check of any areas that need attention. It is an easy way to keep the finish and the cabin in good shape between full details.',
      includes: [
        'Snow foam pre-soak and gentle hand wash',
        'Wheels and tires cleaned and dressed',
        'Quick interior vacuum and wipe-down',
        'Glass cleaned inside and out',
        'Walkaround check and maintenance notes',
      ],
      bestFor: 'Vehicles we already look after, or cars with an existing coating.',
      benefits: [
        'Keeps a coated or freshly detailed car in shape',
        'Safe foam wash with wheel and tire care',
        'Quick interior refresh between full details',
      ],
      note: 'Recommended for vehicles with an existing coating or a recently completed full detail. We can set up a schedule that suits you.',
      priceFrom: null,
      image: '/media/images/service-maintenance-detailing-mobile-wash-temecula.webp',
      imageAlt: 'Snow foam and rinse water running off a detailed alloy wheel beside a pressure washer hose in a driveway.',
    },
  ] satisfies Service[],

  servicesCopy: {
    eyebrow: 'Services',
    titleLineOne: 'Detailing Services',
    titleLineTwo: 'Built Around You.',
    intro:
      'Six focused services, one standard of care. Every appointment is planned around your vehicle, its condition and what you want from it — at your home or workplace in Temecula, Murrieta, Menifee and nearby communities.',
    hintLead: 'Select',
    hint: 'Learn More on any service to see exactly what is included.',
  },

  work: {
    eyebrow: 'Our Work',
    titleLineOne: 'The Work',
    titleLineTwo: 'Speaks for Itself.',
    body:
      'A closer look at the vehicles, cabins and finishing details in the Top Tier portfolio — real work from real appointments.',
    disclaimer: 'All photos in this gallery were supplied by Top Tier Mobile Detailing.',
    viewerHint: 'Select any image to view it full size.',
    featuredLabel: 'Featured',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'exterior', label: 'Exterior' },
      { id: 'interior', label: 'Interior' },
      { id: 'details', label: 'Details' },
    ],
    items: [
      {
        id: 'classic-coupe-gloss-roof',
        title: 'Classic coupe — gloss finish',
        category: 'exterior',
        image: '/media/images/gallery-classic-coupe-gloss-roof-temecula.webp',
        alt: 'High-angle view of the glossy lime-green roof and open door of a classic sports coupe with a wooden steering wheel.',
        width: 1500,
        height: 2000,
      },
      {
        id: 'white-pickup-exterior',
        title: 'White pickup — exterior',
        category: 'exterior',
        image: '/media/images/gallery-white-pickup-exterior-temecula.webp',
        alt: 'A clean white GMC pickup truck with chrome wheels and grille parked on a concrete driveway in bright sun.',
        width: 1125,
        height: 2000,
      },
      {
        id: 'leather-armrest-detail',
        title: 'Leather armrest — stitch detail',
        category: 'details',
        image: '/media/images/gallery-leather-armrest-detail-temecula.webp',
        alt: 'Close-up of a clean black leather door armrest with double stitching beside grey fabric trim.',
        width: 2000,
        height: 1500,
      },
      {
        id: 'ram-pickup-steering-wheel',
        title: 'RAM pickup — steering wheel',
        category: 'interior',
        image: '/media/images/gallery-ram-pickup-steering-wheel-temecula.webp',
        alt: 'Black leather RAM steering wheel and clean dashboard inside a pickup truck.',
        width: 1500,
        height: 2000,
      },
      {
        id: 'towel-business-cards-armrest',
        title: 'Finishing touches — towel and cards',
        category: 'details',
        image: '/media/images/gallery-towel-business-cards-armrest-temecula.webp',
        alt: 'A folded grey microfiber towel and two Top Tier Mobile Detailing business cards on a black leather armrest.',
        width: 2000,
        height: 1500,
      },
      {
        id: 'classic-coupe-front',
        title: 'Classic coupe — front view',
        category: 'exterior',
        image: '/media/images/gallery-classic-coupe-front-temecula.webp',
        alt: 'Front view of a lime-green classic sports coupe with round headlights and a chrome bumper, parked under a canopy.',
        width: 1500,
        height: 2000,
      },
      {
        id: 'classic-coupe-hatch-cabin',
        title: 'Classic coupe — hatch and cabin',
        category: 'interior',
        image: '/media/images/gallery-classic-coupe-hatch-cabin-temecula.webp',
        alt: 'Open rear hatch of a lime-green classic sports coupe showing the black cargo area, front seats and dashboard.',
        width: 2000,
        height: 1500,
      },
      {
        id: 'classic-coupe-rear',
        title: 'Classic coupe — rear quarter',
        category: 'exterior',
        image: '/media/images/gallery-classic-coupe-rear-temecula.webp',
        alt: 'Rear three-quarter view of a lime-green classic sports coupe with a chrome bumper and tail lights under a canopy.',
        width: 1500,
        height: 2000,
      },
      {
        id: 'ram-pickup-air-vent',
        title: 'RAM pickup — vent detail',
        category: 'details',
        image: '/media/images/gallery-ram-pickup-air-vent-temecula.webp',
        alt: 'Close-up of a clean black dashboard air vent with silver trim and controls in a RAM pickup.',
        width: 1500,
        height: 2000,
      },
      {
        id: 'pickup-cabin-rear-seats',
        title: 'Pickup cabin — rear seats',
        category: 'interior',
        image: '/media/images/gallery-pickup-cabin-rear-seats-temecula.webp',
        alt: 'View through an open rear door of a black leather pickup cabin with rear bench seats and rubber floor mats.',
        width: 1500,
        height: 2000,
      },
    ] satisfies GalleryItem[],
  },

  why: {
    eyebrow: 'Why Top Tier',
    titleLineOne: 'The Difference Is',
    titleLineTwo: 'in the Details.',
    body:
      'Anyone can rinse a car. A proper detail is a process — and the difference shows in the paint, the cabin and how the car feels to get back into.',
    image: '/media/images/why-choose-top-tier-black-luxury-cars-temecula.webp',
    imageAlt: 'Close-up of a foam-covered black alloy wheel with an orange brake caliper on a car being washed.',
    badgeTitle: 'We come to you',
    badgeText: 'Mobile detailing across Temecula & nearby',
    reasons: [
      {
        index: '01',
        title: 'Mobile service convenience',
        text: 'We arrive with the equipment, products and tools needed to detail your vehicle at your home or workplace.',
      },
      {
        index: '02',
        title: 'Professional attention to detail',
        text: 'Every panel, seam and surface gets the time it needs. We work in a set order so nothing gets missed.',
      },
      {
        index: '03',
        title: 'Quality-focused approach',
        text: 'Paint, glass, leather, fabric and trim each get products chosen for that surface — never one cleaner for everything.',
      },
      {
        index: '04',
        title: 'Convenient scheduling',
        text: 'Request a time that suits you. We confirm availability for your service address and give you a clear time window.',
      },
      {
        index: '05',
        title: 'Premium vehicle care',
        text: 'Daily driver or weekend car — every vehicle gets the same care and a final inspection before we pack up.',
      },
    ],
  },

  about: {
    eyebrow: 'About Top Tier',
    titleLineOne: 'Every Panel.',
    titleLineTwo: 'Every Detail.',
    paragraphs: [
      'Top Tier Mobile Detailing is a local, mobile detailing business based in Temecula, serving Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake, Perris and nearby communities across Southwest Riverside County. We come to your home, your workplace, or wherever your vehicle is parked.',
      'We work methodically: wheels first, then the paint, glass, trim and every reachable corner of the cabin. Every surface gets a product chosen for it. The goal is simple — a vehicle that looks properly cared for and feels good to get into.',
      'Because we bring the equipment and products to you, a proper detail fits around your day. Tell us what you drive and what is bothering you, and we will recommend the service that makes the most sense.',
    ],
    tag: 'Temecula based · Mobile service',
    expectations: [
      'We come to your home or workplace with the equipment and products.',
      'Paint, glass, leather, fabric and trim each get a product chosen for that surface.',
      'We inspect the finished work with you before we pack up.',
    ],
    /** Optional personal note from the owner — add text here and it appears as a pull quote. */
    ownerNote: '',
    /** Pull quote shown when no owner note is set. */
    quote: 'More than a clean car. It’s a standard.',
    image: '/media/images/about-mobile-detailing-setup-temecula.webp',
    imageAlt: 'Mobile detailing setup in a commercial lot: a canopy over a green classic coupe, with a pressure washer, vacuum and generator in the foreground.',
    imageCaption: 'Mobile setup on site — canopy, pressure washer, vacuum and generator.',
  },

  serviceArea: {
    eyebrow: 'Service Area',
    titleLineOne: 'Premium Detailing.',
    titleLineTwo: 'Brought to Your Door.',
    body:
      'Top Tier Mobile Detailing is based in Temecula, California, and serves Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake, Perris and nearby communities across Southwest Riverside County. We come to you — so there is no shop to drive to and no waiting room.',
    availability:
      'Availability depends on your service address. When you request a detail, include your city or ZIP code and we will confirm whether we can reach you — and when.',
    areas: [
      { name: 'Temecula', primary: true, x: 419, y: 438, labelDx: 0, labelDy: 30, anchor: 'middle' },
      { name: 'Murrieta', x: 310, y: 346, labelDx: -16, labelDy: 6, anchor: 'end' },
      { name: 'Menifee', x: 358, y: 127, labelDx: 16, labelDy: 6, anchor: 'start' },
      { name: 'Lake Elsinore', x: 121, y: 171, labelDx: 16, labelDy: 6, anchor: 'start' },
      { name: 'Wildomar', x: 200, y: 277, labelDx: -16, labelDy: 6, anchor: 'end' },
      { name: 'Canyon Lake', x: 250, y: 196, labelDx: 0, labelDy: 27, anchor: 'middle' },
      { name: 'Perris', x: 500, y: 58, labelDx: 0, labelDy: 27, anchor: 'middle' },
    ] satisfies ServiceArea[],
    surrounding: 'Plus surrounding communities',
    steps: [
      {
        title: 'Share your address',
        text: 'Send your city or ZIP code with your booking request.',
      },
      {
        title: 'We confirm coverage',
        text: 'We check availability for your service address and reply.',
      },
      {
        title: 'Pick your time',
        text: 'You receive a clear quote and a time window for your detail.',
      },
    ],
  },

  booking: {
    eyebrow: 'Booking',
    titleLineOne: 'Your Next Detail',
    titleLineTwo: 'Starts Here.',
    body:
      'Tell us what you drive, where it is parked and what you would like done. We will review the request and reply to confirm availability, timing and pricing.',
    steps: [
      'Share your vehicle, location and preferred date.',
      'We check availability for your address and reply.',
      'You receive a clear quote and time window.',
      'We arrive on schedule and detail your vehicle on site.',
    ],
    times: ['Morning (8am – 12pm)', 'Afternoon (12pm – 4pm)', 'Late afternoon (4pm – 7pm)', 'Flexible — best available'],
    notSureOption: 'Not sure — help me choose',
    demoNotice:
      'Demo mode: the booking form is not connected to a booking system yet. Your request will not be sent.',
  },

  contactSection: {
    eyebrow: 'Contact',
    titleLineOne: "Let's Get Your Vehicle",
    titleLineTwo: 'Looking Its Best.',
    body:
      'Questions about your paint, your interior or your location? Call or text (951) 823-3207, send a message on Instagram, or use the booking request and we will help you choose the right service.',
    bannerTitle: 'Ready when you are.',
    bannerBody: 'Send your vehicle details and location in the booking request. We will confirm availability for your area.',
  },

  /**
   * Copy for the Google Reviews section.
   * When /api/google-reviews returns real place data and reviews (official Google Places API
   * (New)), the rating, count and up to five review cards render with Google Maps attribution.
   * Until then the section shows an honest coming-soon state with the verified Google listing
   * link. Never hard-code reviews, names, stars or counts here.
   */
  reviews: {
    eyebrow: 'Google Reviews',
    titleLineOne: 'Trusted by Drivers.',
    titleLineTwo: 'Reviewed on Google.',
    body: 'Genuine feedback from customers who booked a mobile detail with Top Tier, loaded from Google Maps.',
    basedOn: 'Google reviews',
    readAll: 'Read All Reviews',
    writeReview: 'Leave a Google Review',
    postedOn: 'Posted on Google',
    attribution: 'Reviews from Google Maps',
    orderNote: 'Shown in the order Google provides them.',
    pageLink: 'Open the full Reviews page',
    empty: {
      lead: 'Genuine feedback from real customers, loaded directly from our Google Business Profile.',
      status: 'Google reviews coming soon',
      body: 'Our Google Business Profile is live. The verified star rating and latest customer reviews will appear here automatically once the Google reviews connection is active. Nothing is shown until then.',
      linkTitle: 'Our Google listing',
      linkPending: 'Listing link coming soon',
      linkLabel: 'Open Our Google Business Profile',
      linkHint: 'See our listing on Google Maps, or leave a review of your own.',
      pageLabel: 'Visit Our Reviews Page',
      expectTitle: 'What will appear here',
      expectations: [
        'The star rating shown on Google',
        'Genuine reviews from real customers',
        'A direct link to our Google listing',
      ],
      cta: 'Book Your Detail',
    },
    /** Copy for the dedicated /reviews/ page. Real rating, names, dates and review text come only from /api/google-reviews. */
    page: {
      eyebrow: 'Google Reviews',
      titleLineOne: 'Real Reviews.',
      titleLineTwo: 'Straight From Google.',
      lead: 'Genuine feedback from drivers who booked a mobile detail with Top Tier across Temecula, Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake and Perris.',
      profileKicker: 'Google Business Profile',
      profileMeta: 'Mobile detailing · Temecula, California',
      connectNote: 'Our Google listing is live. The verified rating and genuine customer reviews load here automatically once the Google reviews connection is active.',
      feedEyebrow: 'Review Feed',
      feedTitle: 'What Drivers Say',
      filterLabel: 'Filter loaded reviews by star rating',
      allLabel: 'All',
      loadedNote: 'Counts reflect only the reviews loaded on this page.',
      showingAll: 'Showing all {count} loaded reviews',
      showingFiltered: 'Showing {shown} of {total} loaded reviews',
      feedNoteTitle: 'Read every review on Google',
      feedNote:
        'This page shows the reviews Google returns through its official Places API (up to five). Our full rating history and every review are on Google Maps.',
      readAllGoogle: 'Read All Reviews on Google',
      openListing: 'Open Our Google Listing',
      coming: {
        status: 'Google reviews coming soon',
        title: 'Real reviews, straight from Google.',
        body: 'Our Google Business Profile is live. This page will show our verified star rating and genuine customer reviews automatically once the Google reviews connection is active. Nothing is shown until then — no sample reviews and no invented stars.',
        expectTitle: 'What will appear here',
        expectations: [
          'The star rating shown on Google',
          'Genuine reviews from real customers',
          'A direct link to each review on Google Maps',
        ],
      },
      cta: {
        eyebrow: 'Your Vehicle Next?',
        title: 'Ready for Your Own Top Tier Detail?',
        body: 'Mobile detailing at your home or workplace across Temecula, Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake and Perris.',
        book: 'Book Your Detail',
        call: 'Call or Text',
        services: 'Explore Our Services',
      },
    },
  },

  footer: {
    description:
      'Mobile detailing for drivers in Temecula, Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake, Perris and surrounding communities. We bring professional vehicle care to your door — inside and out.',
    /** Exact website credit shown at the very bottom of every page. No URL is linked because none is confirmed. */
    credit: 'Website by Next Up Designs',
  },
};

/** Services that are selected in the booking form. */
export const bookingServiceOptions = site.services.map((s) => ({
  value: s.name,
  label: s.name,
}));
