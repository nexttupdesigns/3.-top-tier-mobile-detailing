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

export type GalleryCategory =
  | 'foam'
  | 'exterior'
  | 'interior'
  | 'paint'
  | 'ceramic'
  | 'wheels';

export interface Service {
  id: string;
  /** Number shown in the layout (01–06). */
  index: string;
  name: string;
  description: string;
  longDescription: string;
  includes: string[];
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
  /** Layout size inside the gallery grid. */
  size: 'wide' | 'tall' | 'normal';
  /** Natural pixel size of the image file, used for width/height attributes. */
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
  siteUrl: 'https://3-top-tier-mobile-detailing.vercel.app',

  /* ---------------------------------------------------------------------
   * CONTACT DETAILS — add real details here when available.
   * phone: digits with country code, e.g. "+19515550100" (used for click-to-call)
   * ------------------------------------------------------------------- */
  contact: {
    phone: '',
    phoneDisplay: '',
    email: '',
  },

  /* ---------------------------------------------------------------------
   * SOCIAL PROFILES — add the full profile URL only after the owner confirms
   * the exact, business-owned account. Leave '' while it is unknown: the
   * connection stays hidden / "coming soon" and nothing is guessed.
   * Google Business Profile: site.social.profiles[google] can stay '' because
   * the verified profile link from /api/google-reviews is used automatically.
   * Verified URLs must also be added to "sameAs" in index.html.
   * ------------------------------------------------------------------- */
  social: {
    pendingLabel: 'Social profiles coming soon',
    profiles: [
      { id: 'instagram', label: 'Instagram', url: '' },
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
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Temecula, California — Mobile Detailing',
    titleLineOne: 'Your Vehicle.',
    titleLineTwo: 'Elevated.',
    supporting: 'Premium Mobile Detailing. Exceptional Results.',
    description:
      'Experience professional automotive detailing brought directly to your doorstep. Precision, convenience, and attention to every detail.',
    videoDesktop: '/media/video/hero-foam-cannon-1080.mp4',
    videoMobile: '/media/video/hero-foam-cannon-720.mp4',
    poster: '/media/video/hero-poster.jpg',
    /** Frames from the same film. They crossfade while the video loads and when autoplay is blocked. */
    stills: [
      '/media/video/hero-still-1.webp',
      '/media/video/hero-still-2.webp',
      '/media/video/hero-still-3.webp',
      '/media/video/hero-still-4.webp',
    ],
  },

  intro: {
    eyebrow: 'The Top Tier Standard',
    titleLineOne: 'More Than a Clean Car.',
    titleLineTwo: "It's a Standard.",
    body:
      'Top Tier Mobile Detailing was built around a simple idea: premium vehicle care should be convenient, personal, and done properly. We bring the tools, products, and focus to your driveway — and treat every vehicle as if it were our own.',
  },

  values: [
    {
      index: '01',
      title: 'Attention to Detail',
      text: 'Every vehicle deserves careful attention and professional workmanship.',
    },
    {
      index: '02',
      title: 'Mobile Convenience',
      text: "Professional detailing brought directly to the customer's location.",
    },
    {
      index: '03',
      title: 'Quality-Focused Service',
      text: 'A commitment to quality products, techniques, and results.',
    },
    {
      index: '04',
      title: 'Customer Experience',
      text: 'Making premium vehicle care convenient and straightforward.',
    },
  ],

  services: [
    {
      id: 'exterior-detailing',
      index: '01',
      name: 'Exterior Detailing',
      description:
        'A careful hand wash and exterior detail that restores depth and shine to your paint, wheels, glass, and trim.',
      longDescription:
        'Our exterior detail is built around safe, methodical washing. We start with a snow foam pre-soak to loosen road film, then hand wash every panel with clean media and quality products. Wheels, tires, glass, and trim each get their own attention so the finished result looks sharp from every angle.',
      includes: [
        'Snow foam pre-soak and gentle rinse',
        'Contact-safe hand wash of all painted surfaces',
        'Wheels, tires, and wheel wells cleaned',
        'Bug, tar, and light road spot treatment',
        'Streak-free exterior glass',
        'Tire dressing and trim finish',
      ],
      note: 'Vehicle size and condition can affect the time and price. We confirm everything before we start.',
      priceFrom: null,
      image: '/media/images/service-exterior-detailing-foam-wash-temecula.webp',
      imageAlt: 'A black sports car covered in thick snow foam during an exterior mobile detailing wash.',
    },
    {
      id: 'interior-detailing',
      index: '02',
      name: 'Interior Detailing',
      description:
        'A deep cabin clean that lifts dust, dirt, and daily wear from every surface, leaving your interior fresh and refined.',
      longDescription:
        'Daily driving leaves its mark on the places you touch most. Our interior detail works through the cabin systematically — from carpets and seat rails to vents, console, and glass — so nothing is overlooked. Leather and fabric are treated with products matched to the material.',
      includes: [
        'Full vacuum of carpets, seats, boot, and crevices',
        'Dashboard, console, and door panels cleaned',
        'Leather or fabric seats cleaned and conditioned',
        'Air vents, cup holders, and switches detailed',
        'Interior glass cleaned streak-free',
        'Light stain treatment as needed',
      ],
      note: 'Heavy stains, pet hair, and odour treatment may need extra time. We will advise you first.',
      priceFrom: null,
      image: '/media/images/service-interior-detailing-cabin-cleaning-temecula.webp',
      imageAlt: 'A detailer carefully wiping down the steering wheel and dashboard of a luxury car interior.',
    },
    {
      id: 'full-detailing',
      index: '03',
      name: 'Full Interior & Exterior Detailing',
      description:
        'The complete Top Tier experience. Interior and exterior detailed in one appointment, at your location.',
      longDescription:
        'Our most complete single-visit service. We combine the full exterior detail and the full interior detail into one appointment, finishing with a walkaround inspection together so you can see exactly what was done. Ideal for vehicles that have not been detailed in a while, or before a sale, a road trip, or a special occasion.',
      includes: [
        'Everything in Exterior Detailing',
        'Everything in Interior Detailing',
        'Snow foam pre-soak and contact-safe hand wash',
        'Wheels, tires, glass, and trim finished',
        'Full cabin deep clean and vacuum',
        'Final inspection with you before we pack up',
      ],
      note: 'Allow the most time for this service. We confirm a time window when we confirm your booking.',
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
      note: 'Paint condition varies. After inspecting your vehicle we will recommend the level of work it actually needs.',
      priceFrom: null,
      image: '/media/images/service-paint-enhancement-machine-polishing-temecula.webp',
      imageAlt: 'A detailing technician using a dual-action polisher on the glossy black fender of a car.',
    },
    {
      id: 'ceramic-coating',
      index: '05',
      name: 'Ceramic Coating',
      description:
        'A protective ceramic layer that bonds to your paint for deeper gloss, easier washing, and long-lasting protection.',
      longDescription:
        'Ceramic coating creates a hard, hydrophobic layer over your paint that helps repel water and contaminants while adding real depth to the finish. Proper preparation is everything: we decontaminate and prepare the paint first, then apply the coating in a controlled, shaded environment and guide you through simple aftercare.',
      includes: [
        'Thorough wash and paint decontamination',
        'Paint preparation and polish as required',
        'Panel wipe before application',
        'Professional ceramic coating applied to prepared surfaces',
        'Curing guidance and aftercare instructions',
        'Follow-up advice on safe washing',
      ],
      note: 'Coating options and durability vary. We will recommend a package after inspecting your vehicle and its paint.',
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
        'A vehicle looks its best when care is consistent. Maintenance detailing is a regular, lighter service for vehicles we already look after: a safe foam wash, wheel and tire clean, a quick interior refresh, and a check of any areas that need attention. It is an easy way to protect your investment and keep that just-detailed look.',
      includes: [
        'Snow foam pre-soak and gentle hand wash',
        'Wheels and tires cleaned and dressed',
        'Quick interior vacuum and wipe-down',
        'Glass cleaned inside and out',
        'Walkaround check and maintenance notes',
      ],
      note: 'Recommended for vehicles with an existing coating or recently completed full detail. We can tailor a schedule to suit you.',
      priceFrom: null,
      image: '/media/images/service-maintenance-detailing-mobile-wash-temecula.webp',
      imageAlt: 'A car covered in foam in a residential driveway during a mobile maintenance detailing visit.',
    },
  ] satisfies Service[],

  servicesCopy: {
    eyebrow: 'Services',
    titleLineOne: 'Detailing Services',
    titleLineTwo: 'Without Compromise.',
    intro:
      'Six focused services, one standard of care. Every appointment is tailored to your vehicle, its condition, and your goals — at your location.',
    hintLead: 'Select',
    hint: 'Learn More on any service to see exactly what is included.',
  },

  work: {
    /** How many photos appear before the before/after block in the "All" view. */
    comparisonAfter: 7,
    eyebrow: 'Our Work',
    titleLineOne: 'The Results',
    titleLineTwo: 'Speak for Themselves.',
    body:
      'A closer look at the process — snow foam, hand-finished details, corrected paint, and protected surfaces.',
    disclaimer:
      'Photography on this site is licensed stock imagery used for illustration — not photographs of completed customer work.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'foam', label: 'Foam Wash' },
      { id: 'exterior', label: 'Exterior' },
      { id: 'interior', label: 'Interior' },
      { id: 'paint', label: 'Paint Correction' },
      { id: 'ceramic', label: 'Ceramic Coating' },
      { id: 'wheels', label: 'Wheels & Tires' },
      { id: 'comparison', label: 'Before & After' },
    ],
    items: [
      {
        id: 'foam-sedan',
        title: 'Foam cannon wash — luxury sedan',
        category: 'foam',
        image: '/media/images/gallery-foam-cannon-wash-luxury-sedan-temecula.webp',
        alt: 'A black luxury sedan covered in thick white snow foam during a foam cannon wash.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'foam-headlight',
        title: 'Foam wash — headlight detail',
        category: 'foam',
        image: '/media/images/gallery-foam-wash-headlight-detail-temecula.webp',
        alt: 'Close-up of a car headlight and bonnet covered in white foam.',
        width: 1200,
        height: 1500,
        size: 'tall',
      },
      {
        id: 'interior-cabin',
        title: 'Interior — cabin & leather care',
        category: 'interior',
        image: '/media/images/gallery-interior-cabin-leather-care-temecula.webp',
        alt: 'A detailer wiping down the leather door panel and rear seat of a luxury SUV cabin.',
        width: 1200,
        height: 1500,
        size: 'tall',
      },
      {
        id: 'foam-door',
        title: 'Snow foam — door handle detail',
        category: 'foam',
        image: '/media/images/gallery-snow-foam-door-handle-detail-temecula.webp',
        alt: 'Foam and water droplets running over the door handle of a black car.',
        width: 1600,
        height: 1067,
        size: 'normal',
      },
      {
        id: 'wheel-foam',
        title: 'Wheel & tire — foam clean',
        category: 'wheels',
        image: '/media/images/gallery-wheel-tire-foam-clean-temecula.webp',
        alt: 'A black alloy wheel and tire covered in soap foam during cleaning.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'foam-grille',
        title: 'Foam wash — grille close-up',
        category: 'foam',
        image: '/media/images/gallery-foam-wash-grille-close-up-temecula.webp',
        alt: 'Close-up of a luxury car grille and bonnet covered in thick white foam.',
        width: 1600,
        height: 1067,
        size: 'normal',
      },
      {
        id: 'ceramic-beading',
        title: 'Ceramic coating — water beading',
        category: 'ceramic',
        image: '/media/images/gallery-ceramic-coating-water-beading-temecula.webp',
        alt: 'Tight water beads sitting on the headlight and bonnet of a freshly coated dark car.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'interior-glass',
        title: 'Interior — glass & door detail',
        category: 'interior',
        image: '/media/images/gallery-interior-glass-door-detail-temecula.webp',
        alt: 'A hand cleaning a car door window with a sponge and soapy water.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'exterior-finished',
        title: 'Exterior — finished black paint',
        category: 'exterior',
        image: '/media/images/gallery-exterior-finished-black-paint-temecula.webp',
        alt: 'A clean black luxury coupe with deep gloss reflections parked on a city street.',
        width: 1200,
        height: 1500,
        size: 'tall',
      },
      {
        id: 'interior-dashboard',
        title: 'Interior — dashboard wipe-down',
        category: 'interior',
        image: '/media/images/gallery-interior-dashboard-wipe-down-temecula.webp',
        alt: 'A hand wiping the dashboard and centre screen of a car with a microfibre cloth.',
        width: 1600,
        height: 900,
        size: 'wide',
      },
      {
        id: 'paint-polish',
        title: 'Paint correction — machine polish',
        category: 'paint',
        image: '/media/images/gallery-paint-correction-machine-polish-temecula.webp',
        alt: 'A rotary polisher with a soft pad working over a glossy black car fender.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'wheel-hand',
        title: 'Wheel & tire — hand clean',
        category: 'wheels',
        image: '/media/images/gallery-wheel-tire-hand-clean-temecula.webp',
        alt: 'A hand cleaning an alloy wheel with a sponge and soapy water.',
        width: 1200,
        height: 1500,
        size: 'normal',
      },
      {
        id: 'mobile-driveway',
        title: 'Mobile service — driveway foam wash',
        category: 'foam',
        image: '/media/images/gallery-mobile-driveway-foam-wash-temecula.webp',
        alt: 'A car covered in foam outside a home during a mobile detailing visit.',
        width: 1600,
        height: 1067,
        size: 'wide',
      },
      {
        id: 'ceramic-gloss',
        title: 'Ceramic coating — gloss finish',
        category: 'ceramic',
        image: '/media/images/gallery-ceramic-coating-gloss-finish-temecula.webp',
        alt: 'Glossy black sports car front with crisp reflections after ceramic coating.',
        width: 1200,
        height: 1500,
        size: 'normal',
      },
    ] satisfies GalleryItem[],
    comparison: {
      title: 'Paint enhancement — polishing stage to finished gloss',
      before: '/media/images/comparison-before-paint-enhancement-temecula.webp',
      beforeAlt: 'A technician machine polishing glossy black car paint with a dual-action polisher.',
      after: '/media/images/comparison-after-gloss-finish-temecula.webp',
      afterAlt: 'Glossy black sports car front with sharp reflections after finishing.',
      caption:
        'Illustrative comparison using licensed stock photography — not a customer vehicle.',
    },
  },

  why: {
    eyebrow: 'Why Top Tier',
    titleLineOne: 'The Difference Is',
    titleLineTwo: 'in the Details.',
    body:
      'Anyone can rinse a car. A proper detail is a process — and the difference shows in the paint, the cabin, and the way the whole experience feels.',
    image: '/media/images/why-choose-top-tier-black-luxury-cars-temecula.webp',
    imageAlt: 'A black Lamborghini with deep glossy paintwork and orange brake calipers parked in a detailing garage.',
    badgeTitle: 'We come to you',
    badgeText: 'Mobile detailing across Temecula & nearby',
    reasons: [
      {
        index: '01',
        title: 'Mobile service convenience',
        text: 'We arrive with everything needed to detail your vehicle at your home or workplace.',
      },
      {
        index: '02',
        title: 'Professional attention to detail',
        text: 'Every panel, seam, and surface gets the time and care it needs.',
      },
      {
        index: '03',
        title: 'Quality-focused approach',
        text: 'Careful methods and quality products chosen to protect your vehicle’s finish.',
      },
      {
        index: '04',
        title: 'Convenient scheduling',
        text: 'Request a time that suits you. We confirm availability based on your service address.',
      },
      {
        index: '05',
        title: 'Premium vehicle care',
        text: 'From daily drivers to weekend cars, every vehicle is treated to the same standard.',
      },
    ],
  },

  about: {
    eyebrow: 'About Top Tier',
    titleLineOne: 'Passion for Cars.',
    titleLineTwo: 'Commitment to Quality.',
    paragraphs: [
      'Top Tier Mobile Detailing is a professional mobile detailing business serving Temecula and the surrounding communities. We bring the detailing experience to you — at your home, your workplace, or wherever your vehicle is parked.',
      'Our approach is straightforward. We treat every vehicle with care, work methodically, and pay attention to the details that separate a clean car from a properly detailed one. From the first rinse to the final wipe-down, the goal is the same: a result you are proud to drive.',
      'Because we come to you, premium vehicle care fits around your schedule instead of the other way around. Tell us about your vehicle and we will recommend the right service.',
    ],
    /** Optional personal note from the owner — add text here and it appears as a pull quote. */
    ownerNote: '',
    /** Pull quote shown when no owner note is set. */
    quote: 'More than a clean car. It’s a standard.',
    image: '/media/images/about-mobile-detailer-foam-wash-temecula.webp',
    imageAlt: 'A mobile detailer hand-washing the bonnet of a foam-covered car by hand.',
    imageCaption: 'Careful, hands-on workmanship — every visit, every vehicle.',
  },

  serviceArea: {
    eyebrow: 'Service Area',
    titleLineOne: 'Premium Detailing.',
    titleLineTwo: 'Brought to Your Door.',
    body:
      'Top Tier Mobile Detailing is based in Temecula, California and serves nearby communities throughout Southwest Riverside County. We come to your location, so there is no shop to drive to and no waiting room.',
    availability:
      'Mobile service availability depends on your service address. Send us your location when you request a detail and we will confirm whether we can reach you — and when.',
    areas: [
      { name: 'Temecula', primary: true, x: 419, y: 438, labelDx: 0, labelDy: 30, anchor: 'middle' },
      { name: 'Murrieta', x: 310, y: 346, labelDx: -16, labelDy: 6, anchor: 'end' },
      { name: 'Menifee', x: 358, y: 127, labelDx: 16, labelDy: 6, anchor: 'start' },
      { name: 'Wildomar', x: 200, y: 277, labelDx: -16, labelDy: 6, anchor: 'end' },
      { name: 'Lake Elsinore', x: 121, y: 171, labelDx: 16, labelDy: 6, anchor: 'start' },
    ] satisfies ServiceArea[],
    surrounding: 'Plus surrounding communities',
  },

  booking: {
    eyebrow: 'Booking',
    titleLineOne: 'Your Next Detail',
    titleLineTwo: 'Starts Here.',
    body:
      'Tell us about your vehicle and what you are looking for. We will review your request and get back to you to confirm availability, timing, and pricing.',
    steps: [
      'Send your vehicle and location details.',
      'We confirm availability for your area.',
      'You receive a clear quote and time window.',
      'We arrive and detail your vehicle at your location.',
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
      'Questions about a service, your paint, or your location? Reach out with the details below, or send a booking request and we will take it from there.',
    bannerTitle: 'Ready when you are.',
    bannerBody: 'Send your vehicle details and location in the booking request — we confirm availability for your area.',
  },

  /** Copy for the Google Reviews section. The section only renders when /api/google-reviews returns real reviews. */
  reviews: {
    eyebrow: 'Google Reviews',
    titleLineOne: 'Trusted by Drivers.',
    titleLineTwo: 'Reviewed on Google.',
    body: 'Genuine feedback from customers who booked a mobile detail with Top Tier. Reviews are loaded directly from our Google Business Profile.',
    basedOn: 'Google reviews',
    readAll: 'Read All Google Reviews',
    writeReview: 'Leave Us a Review',
    postedOn: 'Posted on Google',
    excerptNote: 'Excerpts shown. Read the full reviews on Google.',
  },

  footer: {
    description:
      'Premium mobile automotive detailing serving Temecula, Murrieta, Menifee, Wildomar, Lake Elsinore and surrounding communities. We bring professional vehicle care directly to your door.',
  },
};

/** Services that are selected in the booking form. */
export const bookingServiceOptions = site.services.map((s) => ({
  value: s.name,
  label: s.name,
}));
