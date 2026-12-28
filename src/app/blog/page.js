import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { blogPosts } from '@/data/siteData';

export const metadata = {
  title: 'UAE Videography Insights | FM Media',
  description:
    'Practical guidance on planning event coverage, corporate films, brand videos, and social content in the UAE.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Video Insights | FM Media',
    description: 'Ideas and practical guidance for your next video project.',
    url: '/blog',
    images: ['/img/blog/blog-hero.jpg'],
  },
};

export default function BlogPage() {
  return (
    <>
      <Breadcrumb title="Our Blog" currentLabel="Blog" />

      <section className="blog spad">
        <div className="container">
          <div className="row">
            {blogPosts.map((post) => (
              <div key={post.slug} className="col-lg-4 col-md-6 col-sm-6">
                <article className="blog__item">
                  <h4>{post.title}</h4>
                  <ul>
                    <li>By {post.author}</li>
                  </ul>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`}>
                    Read more <span className="arrow_right" />
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
