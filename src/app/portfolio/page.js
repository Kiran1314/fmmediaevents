import Breadcrumb from '@/components/Breadcrumb';
import PortfolioGrid from '@/components/PortfolioGrid';

export const metadata = {
  title: 'Videography Portfolio | FM Media UAE',
  description:
    'Explore video work across live events, corporate films, brand stories, interviews, and social content.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Videography Portfolio | FM Media',
    description: 'A selection of video styles and production work for UAE businesses, events, and brands.',
    url: '/portfolio',
    images: ['/img/portfolio/portfolio-1.jpg'],
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumb title="Our Portfolio" currentLabel="Portfolio" />
      <PortfolioGrid />
    </>
  );
}
