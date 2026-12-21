import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { blogPosts } from '@/data/siteData';

export const metadata = {
  title: 'Blog | Video Marketing, Storytelling & Production Insights',
  description:
    'Read expert articles on social media video sharing, 6-second bumper ads, recruitment videos, and digital video marketing strategies.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog | Videograph',
    description: 'Video production insights, social video strategy, and studio updates.',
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
                    <li>
                      <time dateTime={post.isoDate}>{post.date}</time>
                    </li>
                    <li>{post.commentsCount}</li>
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
