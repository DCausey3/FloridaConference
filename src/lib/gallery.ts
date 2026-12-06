export type GalleryPhoto = {
  src: string;
  alt: string;
  caption?: string;
  album: string;
  featured?: boolean;
};

export type GalleryAlbum = { id: string; title: string };

export const albums: GalleryAlbum[] = [
  { id: 'florida-conference-events', title: 'Florida Conference Events' },
  { id: 'eedlo-82nd-convention', title: "Hosting EEDLO's 82nd Convention" },
];

export const photos: GalleryPhoto[] = [
  {
    src: '/Florida_Conference_event_photos/230A0404a.jpg',
    alt: 'Florida Conference lay leaders presenting an award',
    caption: 'Recognizing service and leadership',
    album: 'florida-conference-events',
    featured: true,
  },
  {
    src: '/Florida_Conference_event_photos/230A9982%20copy.jpg',
    alt: 'Florida Conference members gathered at a banquet',
    caption: 'Fellowship at a Florida Conference gathering',
    album: 'florida-conference-events',
    featured: true,
  },
  {
    src: '/Florida_Conference_event_photos/IMG_7614.JPG',
    alt: 'Florida Conference members together',
    caption: 'Florida Conference fellowship',
    album: 'florida-conference-events',
  },
  {
    src: '/Florida_Conference_event_photos/IMG_7886.PNG',
    alt: 'Florida Conference lay leaders at an event',
    caption: 'Florida Conference event',
    album: 'florida-conference-events',
  },
  {
    src: '/hosting_EEDLO_82nd_Convention/230A0038%20copy.jpg',
    alt: 'Convention members presenting a scholarship award',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
  {
    src: '/hosting_EEDLO_82nd_Convention/230A0052%20copy.jpg',
    alt: 'Members gathered at the 82nd EEDLO Convention',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
  {
    src: '/hosting_EEDLO_82nd_Convention/230A0089%20copy.jpg',
    alt: 'A speaker addressing the 82nd EEDLO Convention',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
  {
    src: '/hosting_EEDLO_82nd_Convention/230A9991%20copy.jpg',
    alt: 'Convention attendees gathered for a group photo',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
  {
    src: '/230A0002%20copy%20-%20Copy.jpg',
    alt: 'Members attending the 82nd EEDLO Convention',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0005%20copy.jpg',
    alt: 'Convention attendees gathering for fellowship',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0014%20copy.jpg',
    alt: 'A convention speaker at the podium',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
  {
    src: '/230A0025%20copy.jpg',
    alt: 'Lay members gathered during the convention',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0065%20copy%202.jpg',
    alt: 'Convention attendees gathered in fellowship',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0067%20copy.jpg',
    alt: 'A member speaking during a convention session',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0080%20copy.jpg',
    alt: 'Members participating in a convention workshop',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0107%20copy.jpg',
    alt: 'Convention members gathered for a group photo',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A0112%20copy.jpg',
    alt: 'Lay members attending a convention session',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A9775%20copy.jpg',
    alt: 'A convention attendee receiving recognition',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A9952%20copy.jpg',
    alt: 'Members gathered for the convention program',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
  },
  {
    src: '/230A9983%20copy.jpg',
    alt: 'Florida Conference members at the convention',
    caption: "Hosting EEDLO's 82nd Convention",
    album: 'eedlo-82nd-convention',
    featured: true,
  },
];

export const featuredPhotos = () => photos.filter((photo) => photo.featured);
