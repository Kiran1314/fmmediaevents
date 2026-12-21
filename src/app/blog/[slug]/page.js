import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { blogPosts, siteConfig } from '@/data/siteData';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.isoDate,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.heroImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.heroImage],
    },
  };
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const post = blogPosts[currentIndex];
  const prevPost = blogPosts[(currentIndex - 1 + blogPosts.length) % blogPosts.length];
  const nextPost = blogPosts[(currentIndex + 1) % blogPosts.length];
  const recentPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${post.heroImage}`,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/img/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      {/* Blog Details Hero */}
      <section
        className="blog-hero spad set-bg"
        style={{ backgroundImage: `url(${post.heroImage})` }}
      >
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="blog__hero__text">
                <h1>{post.title}</h1>
                <ul>
                  <li>
                    by <span>{post.author}</span>
                  </li>
                  <li>
                    <time dateTime={post.isoDate}>{post.date}</time>
                  </li>
                  <li>{post.commentsCount}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Details Content */}
      <article className="blog-details spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="blog__details__content">
                <div className="blog__details__text">
                  {post.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {post.quote && (
                  <div className="blog__details__quote">
                    <p>{post.quote.text}</p>
                    <h6>{post.quote.author}</h6>
                    <i className="fa fa-quote-right" aria-hidden="true" />
                  </div>
                )}

                <div className="blog__details__desc">
                  {post.closingParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="blog__details__tags">
                  <span>
                    <i className="fa fa-tag" aria-hidden="true" /> Tag:
                  </span>
                  {post.tags.map((tag) => (
                    <Link key={tag} href="/blog">
                      {tag}
                    </Link>
                  ))}
                </div>

                <div className="blog__details__option">
                  <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <Link href={`/blog/${prevPost.slug}`} className="blog__details__option__item">
                        <h5>
                          <i className="fa fa-angle-left" aria-hidden="true" /> Previous post
                        </h5>
                        <div className="blog__details__option__item__img">
                          <img src="/img/blog/prev.jpg" alt={prevPost.title} width={70} height={70} />
                        </div>
                        <div className="blog__details__option__item__text">
                          <h6>{prevPost.title}</h6>
                          <span>{prevPost.date}</span>
                        </div>
                      </Link>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <Link
                        href={`/blog/${nextPost.slug}`}
                        className="blog__details__option__item blog__details__option__item--right"
                      >
                        <h5>
                          Next post <i className="fa fa-angle-right" aria-hidden="true" />
                        </h5>
                        <div className="blog__details__option__item__img">
                          <img src="/img/blog/next.jpg" alt={nextPost.title} width={70} height={70} />
                        </div>
                        <div className="blog__details__option__item__text">
                          <h6>{nextPost.title}</h6>
                          <span>{nextPost.date}</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="blog__details__recent">
                  <h4>Recent Posts</h4>
                  <div className="row">
                    {recentPosts.map((rPost, idx) => (
                      <div key={rPost.slug} className="col-lg-4 col-md-6 col-sm-6">
                        <Link href={`/blog/${rPost.slug}`} className="blog__details__recent__item d-block">
                          <img
                            src={`/img/blog/ri-${idx + 1}.jpg`}
                            alt={rPost.title}
                            width={240}
                            height={160}
                          />
                          <h5>{rPost.title}</h5>
                          <span>{rPost.date}</span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="blog__details__comment">
                  <h4>Leave a comment</h4>
                  <form action="#">
                    <div className="input__list">
                      <input type="text" placeholder="Name" aria-label="Name" required />
                      <input type="email" placeholder="Email" aria-label="Email" required />
                      <input type="text" placeholder="Website" aria-label="Website" />
                    </div>
                    <textarea placeholder="Comment" aria-label="Comment" required />
                    <button type="submit" className="site-btn">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
