export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: Array<{
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
  }>;
};

export const posts: BlogPost[] = [
  {
    slug: "beating-the-heat-with-solar-shades",
    title: "Beat the Florida Heat: How Solar Shades Keep Your Home Cooler",
    date: "May 15, 2026",
    excerpt:
      "Florida summers are brutal. Solar shades block up to 90% of UV rays, cut your AC bill, and protect your furniture — without blocking your view.",
    image: "/images/screens.jpg",
    imageAlt: "Solar shades on a Florida lanai",
    sections: [
      {
        paragraphs: [
          "Florida summers are brutal. When temperatures hit 95°F and the sun beats down all afternoon, your home's windows become the weakest point in your battle against the heat. Solar shades — also called solar screens — are one of the most effective and affordable ways to cut down on heat gain without sacrificing your view or blocking natural light.",
        ],
      },
      {
        heading: "What Are Solar Shades?",
        paragraphs: [
          "Solar shades are specially woven fabric screens installed over your windows or as part of a screen enclosure. Unlike blackout shades, solar shades use an open-weave mesh that blocks UV rays and reduces solar heat gain while still letting you see outside. The openness factor — typically 3 to 10 percent — determines how much light and heat passes through.",
        ],
      },
      {
        heading: "Why They Work So Well in Florida",
        paragraphs: [
          "Florida's intense summer sun hits from multiple angles throughout the day. High-quality solar shades can block up to 90% of UV rays, which means:",
        ],
        bullets: [
          "Indoor temperatures drop noticeably, even on the hottest days",
          "Your air conditioner works less — lowering your electric bill",
          "Furniture, flooring, and artwork are protected from fading",
          "Harsh glare on TV screens and computers is eliminated",
          "Your lanai or patio becomes usable even in the heat of July",
        ],
      },
      {
        heading: "Solar Shades vs. Storm Shutters",
        paragraphs: [
          "Storm shutters are essential for hurricane protection, but solar shades serve a different year-round purpose. Many Southwest Florida homeowners use both — solar shades for daily comfort and energy savings, storm shutters for when severe weather rolls in. RL Spencer installs both, so we can help you plan a complete exterior solution tailored to your home.",
        ],
      },
      {
        heading: "Ready to Stay Cooler This Summer?",
        paragraphs: [
          "We install solar screen enclosures for lanais and patios, turning your outdoor space into a shaded, comfortable retreat. We also retrofit screens into existing enclosures. Call us for a free estimate — and start saving on your electric bill before the summer heat peaks.",
        ],
      },
    ],
  },
  {
    slug: "rainy-season-hurricane-prep",
    title: "Southwest Florida Rainy Season: How to Protect Your Home Before the Storms Hit",
    date: "May 28, 2026",
    excerpt:
      "Rainy season runs June through November. The best time to prepare your roof, shutters, and gutters is before the first storm forms — here's what every Southwest Florida homeowner should do now.",
    image: "/images/rainingroof.jpg",
    imageAlt: "Roof inspection before hurricane season in Southwest Florida",
    sections: [
      {
        paragraphs: [
          "Southwest Florida's rainy season runs from June through November — and it doesn't ease in gently. Within weeks of the season's start, daily afternoon storms become routine, and the threat of a named hurricane looms over every forecast. For homeowners, the time to prepare is now, before the first system forms in the Gulf.",
        ],
      },
      {
        heading: "Start With Your Roof",
        paragraphs: [
          "Your roof is your home's primary defense against rain and wind. Before rainy season, have a licensed roofer check for:",
        ],
        bullets: [
          "Missing, cracked, or curling shingles",
          "Failed flashing around chimneys, vents, and skylights",
          "Soft spots or areas showing wear and aging",
          "Clogged or sagging gutters that cause water to back up under the eaves",
        ],
      },
      {
        paragraphs: [
          "A small repair caught in April costs a fraction of what water damage to your ceilings, walls, and insulation will cost in August. Don't wait for a leak to tell you there's a problem.",
        ],
      },
      {
        heading: "Stock Up on Tarps",
        paragraphs: [
          "Even a well-maintained roof can suffer sudden damage in a severe storm. Having a few heavy-duty tarps on hand lets you cover any openings fast and prevent further water intrusion until a roofer can get to you. After a major storm, contractors are booked out for weeks — a tarp buys you critical time.",
          "Look for polyethylene tarps rated at least 6 mils thick, in sizes that cover your main roof sections. Store them somewhere dry and accessible.",
        ],
      },
      {
        heading: "Install Storm Shutters Before the Season",
        paragraphs: [
          "Wind-driven rain is often more damaging than flooding. Storm shutters protect your windows and doors from flying debris and the sudden pressure changes that can blow out glass and compromise your home's structure. Accordion shutters, roll-down shutters, and panel systems all have their place — the right choice depends on your windows and budget.",
          "Getting them installed before hurricane season means they'll be ready when a storm is 48 hours out. Don't be the person scrambling to find a contractor the week a Category 3 is in the Gulf.",
        ],
      },
      {
        heading: "Pre-Schedule a Post-Hurricane Inspection",
        paragraphs: [
          "Here's something most homeowners don't think about until it's too late: after a major hurricane, every roofing contractor in Southwest Florida is booked for weeks. RL Spencer now offers pre-scheduled post-hurricane inspections. Sign up before the season, and if a named storm affects our service area, you're already in the queue — guaranteed a faster response than homeowners who call after the fact.",
        ],
      },
      {
        heading: "Your Pre-Season Checklist",
        bullets: [
          "Have your roof professionally inspected before June 1",
          "Clean gutters and downspouts",
          "Install or verify storm shutters are in working order",
          "Know your home's weak points — aging flashing, older shingles",
          "Stock heavy-duty tarps and basic weatherproofing supplies",
          "Pre-schedule a post-storm inspection with RL Spencer",
        ],
      },
    ],
  },
  {
    slug: "hurricane-shutter-prep",
    title: "How to Prepare Your Home with Storm Shutters Before Hurricane Season",
    date: "June 16, 2026",
    excerpt:
      "Don't wait until a storm is 48 hours out. Here's how to get your shutters ready before hurricane season starts — and why it matters more than most homeowners realize.",
    image: "/images/shutters.jpeg",
    imageAlt: "Storm shutters installed on a Southwest Florida home",
    sections: [
      {
        paragraphs: [
          "Every June, Southwest Florida homeowners face the same question: are my shutters ready? Hurricane season runs June through November, and the worst time to find out your shutters don't work is when a Category 3 is two days out. The time to prepare is now — before the season starts, before the hardware stores run out of supplies, and before every contractor in the region is booked solid.",
        ],
      },
      {
        heading: "Know What Type of Shutters You Have",
        paragraphs: [
          "Not all storm shutters are the same, and each type has its own maintenance and deployment requirements:",
        ],
        bullets: [
          "Accordion shutters — fold out from the sides of the window and lock in the center. Check that the track is clear of debris and the locking mechanism engages smoothly.",
          "Roll-down shutters — motor or hand-crank operated. Test the motor or crank now, not when a storm is approaching. Lubricate the guides annually.",
          "Panel shutters — corrugated aluminum or polycarbonate panels stored in a garage or shed. Locate all panels and hardware now and make sure nothing is missing.",
          "Fabric/screen shutters — roll down like a shade. Check for tears, fraying, or broken guides.",
        ],
      },
      {
        heading: "Pre-Season Shutter Checklist",
        paragraphs: [
          "Walk through this checklist before June 1 every year:",
        ],
        bullets: [
          "Test every shutter — open and close each one fully to confirm it operates correctly",
          "Check all locking hardware — bolts, pins, and latches should engage firmly with no play",
          "Lubricate tracks and hinges with a silicone-based spray",
          "Inspect for corrosion — Florida's salt air is tough on metal; sand and repaint any rust spots",
          "Locate all panel hardware — bolts, wing nuts, and tracks for panel systems",
          "Confirm you can deploy alone — if a shutter requires two people, make a plan now",
          "Check motorized shutters with the power off — know how to operate them manually if you lose power",
        ],
      },
      {
        heading: "When to Deploy Your Shutters",
        paragraphs: [
          "The general rule: deploy when a storm watch is issued for your area, not when a warning is issued. A watch means conditions are possible within 48 hours — that gives you time to work carefully. A warning means conditions are expected within 36 hours — by then you should already be buttoned up.",
          "Trying to deploy panel shutters in high winds or rain is dangerous. Give yourself a full day of calm weather to get everything closed properly.",
        ],
      },
      {
        heading: "What If Your Shutters Need Repair or You Don't Have Any?",
        paragraphs: [
          "If your shutters failed the pre-season test — broken tracks, seized motors, missing panels — don't wait. Shutter contractors book up fast once the season starts. RL Spencer installs accordion shutters, roll-down systems, and panel setups for homes across Southwest Florida.",
          "If you don't have shutters at all, now is the time. A properly installed shutter system protects your windows from wind-driven debris, reduces the risk of structural failure, and can lower your homeowner's insurance premium. Call us for a free estimate before the rush starts.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
