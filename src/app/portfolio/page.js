import Breadcrumb from '@/components/Breadcrumb';
import PortfolioGrid from '@/components/PortfolioGrid';

export const metadata = {
  title: 'Portfolio | Commercial, Branding & eCommerce Video Showcase',
  description:
    'Browse our curated video production portfolio across branding, digital marketing, web campaigns, photography, and eCommerce commercials.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio | Videograph',
    description: 'Explore our latest commercial films, brand reels, and photography showcases.',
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
