import type { Metadata } from 'next';
import GalleryGrid from '../components/gallery/GalleryGrid';

export const metadata: Metadata = {
  title: 'Photo Gallery | Florida Conference Lay Organization',
  description:
    'Photos from Florida Conference Lay Organization events, including Florida Conference gatherings and the 82nd EEDLO Convention.',
};

export default function Page() {
  return <GalleryGrid />;
}
