import Link from 'next/link';

export const metadata = {
  title: '404 - Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="spad" style={{ background: '#100028', minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container text-center">
        <div className="section-title center-title">
          <span>Error 404</span>
          <h2>Page Not Found</h2>
        </div>
        <p className="mb-4">The page you are looking for does not exist or has been moved.</p>
        <Link href="/" className="primary-btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
