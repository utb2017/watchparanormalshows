export type Platform = {
  name: string;
  slug: string;
  url: string;
  description: string;
  highlights: string[];
  featured?: boolean;
};

export const platforms: Platform[] = [
  {
    name: 'SparkTV',
    slug: 'sparktv',
    url: 'https://sparktv.ai',
    description:
      'The only streaming service built specifically for paranormal, spiritual, and consciousness content — UFO disclosure, ancient mysteries, ghost investigations, and original series. On-demand, no cable required.',
    highlights: [
      'Paranormal & spiritual originals',
      'UFO, consciousness & ancient mysteries',
      'From $4.99/mo with ads',
    ],
    featured: true,
  },
  {
    name: 'Discovery+',
    slug: 'discovery-plus',
    url: 'https://www.discoveryplus.com',
    description:
      'Home base for Travel Channel and Discovery paranormal franchises — Ghost Adventures, The Dead Files, Kindred Spirits, Destination Fear, Expedition X, and more.',
    highlights: [
      'Ghost Adventures & Travel Channel catalog',
      'The Dead Files, Kindred Spirits',
      'Plans from ~$5.99/mo',
    ],
  },
  {
    name: 'Max (HBO Max)',
    slug: 'max',
    url: 'https://www.hbomax.com',
    description:
      'Many Warner Bros. Discovery paranormal titles stream here through bundled Discovery content — including The Dead Files and select Travel Channel shows depending on your plan.',
    highlights: [
      'Discovery catalog in premium bundles',
      'The Dead Files available',
      'Bundled with Hulu & Disney+ options',
    ],
  },
  {
    name: 'Hulu',
    slug: 'hulu',
    url: 'https://www.hulu.com',
    description:
      'Strong for newer ghost-hunting reboots and History/Fox paranormal hits — Ghost Hunters (revival), Ghost Adventures: House Calls, The Secret of Skinwalker Ranch, and Mystery at Blind Frog Ranch.',
    highlights: [
      'Ghost Hunters revival seasons',
      'Skinwalker Ranch & Blind Frog Ranch',
      'Often bundled with Disney+ & Max',
    ],
  },
  {
    name: 'Gaia',
    slug: 'gaia',
    url: 'https://www.gaia.com',
    description:
      'The go-to for spiritual documentaries, consciousness exploration, ancient wisdom, and metaphysical deep dives — less cable-TV ghost hunting, more mind-expanding docs.',
    highlights: [
      'Consciousness & spirituality docs',
      'Ancient civilizations & mysteries',
      'Yoga, meditation & wellness series',
    ],
  },
  {
    name: 'Tubi',
    slug: 'tubi',
    url: 'https://tubitv.com',
    description:
      'Free, ad-supported paranormal reality — Ghost Files, Paraverse (Jason Hawes), Twin Paranormal, Beyond the Dark, and a growing Reality Haunts category. No subscription needed.',
    highlights: [
      '100% free with ads',
      'Ghost Files, Paraverse, Twin Paranormal',
      'Reality Haunts category',
    ],
  },
  {
    name: 'Pluto TV',
    slug: 'pluto',
    url: 'https://pluto.tv',
    description:
      'Free live and on-demand paranormal channels — ghost-hunting marathons, Most Haunted, and dedicated paranormal reality blocks. Works on smart TVs and browsers.',
    highlights: [
      'Free live paranormal channels',
      'On-demand ghost-hunting series',
      'No account required',
    ],
  },
];
