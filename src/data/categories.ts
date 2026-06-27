export type Category = {
  id: string;
  title: string;
  description: string;
  picks: { title: string; where: string; url: string }[];
  sparktvLane: string;
};

export const categories: Category[] = [
  {
    id: 'ghost-hunting',
    title: 'Ghost Hunting & Investigations',
    description:
      'Lockdown-style paranormal investigations, EVP sessions, and team-based ghost hunts — the bread and butter of cable paranormal TV.',
    picks: [
      {
        title: 'Ghost Adventures',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/ghost-adventures/74a0b187-22a7-47ee-8132-bf9fd15f86cc',
      },
      {
        title: 'Ghost Hunters (revival)',
        where: 'Hulu / Discovery+',
        url: 'https://www.hulu.com/series/ghost-hunters-60a99479-f35e-40c6-a291-d64370864aa1',
      },
      {
        title: 'Ghost Nation',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/ghost-nation/f6f51ca8-9a22-4c3d-81ec-14354a2931af',
      },
      {
        title: 'Paraverse (Jason Hawes)',
        where: 'Tubi (free)',
        url: 'https://tubitv.com/series/300021644/paraverse',
      },
    ],
    sparktvLane:
      'SparkTV carries paranormal investigation docs and series alongside consciousness content — a curated lane for viewers who want ghost hunting without cable bundles.',
  },
  {
    id: 'hauntings',
    title: 'Hauntings & True Paranormal Stories',
    description:
      'Family hauntings, historic locations, and case-based paranormal storytelling — often blending psychic input with detective-style research.',
    picks: [
      {
        title: 'The Dead Files',
        where: 'Discovery+ / Max',
        url: 'https://www.discoveryplus.com/shows/dead-files/c95b000f-1b00-40fe-a272-6a2037005f40',
      },
      {
        title: 'Kindred Spirits',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/kindred-spirits/75a11bec-06f0-41ec-8800-25ca6570c796',
      },
      {
        title: 'Destination Fear',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/destination-fear/7a95bff1-e83e-48f6-98c9-58f7cc5e3c46',
      },
      {
        title: 'Ghost Files',
        where: 'Tubi (free)',
        url: 'https://tubitv.com/series/300017684/ghost-files',
      },
    ],
    sparktvLane:
      'SparkTV features haunting documentaries and paranormal originals — ideal if you want true-story paranormal without hunting through multiple cable apps.',
  },
  {
    id: 'mediums',
    title: 'Mediums & Psychics',
    description:
      'Physical mediums, psychic communicators, and spirit-contact series — from séance-style sessions to medium-led home investigations.',
    picks: [
      {
        title: 'The Dead Files',
        where: 'Discovery+ / Max',
        url: 'https://www.discoveryplus.com/shows/dead-files/c95b000f-1b00-40fe-a272-6a2037005f40',
      },
      {
        title: 'Kindred Spirits',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/kindred-spirits/75a11bec-06f0-41ec-8800-25ca6570c796',
      },
      {
        title: 'Ghost Adventures: House Calls',
        where: 'Hulu',
        url: 'https://www.hulu.com/series/ghost-adventures-house-calls-22742f72-e8be-40d0-84b9-557b5261c03a',
      },
    ],
    sparktvLane:
      'SparkTV explores consciousness, mediumship, and the afterlife through documentaries — a natural fit for viewers drawn to psychic and spiritual themes.',
  },
  {
    id: 'ufo',
    title: 'UFO / UAP',
    description:
      'Government disclosure, extraterrestrial encounters, and unexplained aerial phenomena — from investigative docs to whistleblower testimony.',
    picks: [
      {
        title: 'The Secret of Skinwalker Ranch',
        where: 'Hulu',
        url: 'https://www.hulu.com/series/the-secret-of-skinwalker-ranch',
      },
      {
        title: 'Expedition X',
        where: 'Discovery+',
        url: 'https://www.discoveryplus.com/shows/expedition-x/34737423-1246-4a5e-b681-e68547ae4559',
      },
      {
        title: 'Unacknowledged & UFO docs',
        where: 'SparkTV',
        url: 'https://sparktv.ai',
      },
    ],
    sparktvLane:
      'SparkTV is a primary home for UFO disclosure documentaries — The Program, Unacknowledged, Close Encounters of the Fifth Kind, and government disclosure content.',
  },
  {
    id: 'spiritual',
    title: 'Spiritual & Consciousness Docs',
    description:
      'Mind expansion, sacred sites, psychedelics, ancient wisdom, and human potential — the intersection of science, spirit, and truth-seeking.',
    picks: [
      {
        title: 'Ancient Civilizations',
        where: 'Gaia',
        url: 'https://www.gaia.com/series/ancient-civilizations',
      },
      {
        title: 'Consciousness & spirituality library',
        where: 'Gaia',
        url: 'https://www.gaia.com/films-docs/all-films',
      },
      {
        title: 'Inner Worlds, Outer Worlds & consciousness docs',
        where: 'SparkTV',
        url: 'https://sparktv.ai',
      },
    ],
    sparktvLane:
      'SparkTV is built for this lane — consciousness, spirituality, ancient mysteries, and personal evolution in one dedicated library, not scattered across general streaming apps.',
  },
];
