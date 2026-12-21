export const siteConfig = {
  name: 'Videograph',
  legalName: 'Videograph Production Studio',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.videograph-studio.com',
  description:
    'Award-winning full-service video production company specializing in commercial, broadcast, motion graphics, scriptwriting, and digital video distribution.',
  keywords: [
    'videographer portfolio',
    'video production company',
    'motion graphics studio',
    'scriptwriting and video editing',
    'commercial video production',
    'video hosting and distribution',
  ],
  address: {
    street: 'Los Angeles Gournadi, 1230 Bariasl',
    city: 'Los Angeles',
    region: 'CA',
    postalCode: '90001',
    country: 'US',
  },
  phones: ['1-677-124-44227', '1-688-356-66889'],
  email: 'Support@gmail.com',
  socials: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    dribbble: 'https://dribbble.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export const heroSlides = [
  {
    subtitle: 'Event Photography & Production',
    title: 'Professional Event Photography',
    ctaText: 'Explore our work',
    ctaHref: '/portfolio',
    bannerImage: '/img/banner1.webp',
  },
  {
    subtitle: 'Industrial & Corporate Production',
    title: 'Industrial Corporate Shoots',
    ctaText: 'Explore our work',
    ctaHref: '/portfolio',
    bannerImage: '/img/banner2.webp',
  },
  {
    subtitle: 'AI Animation & Post-Production',
    title: 'AI animation & post video production',
    ctaText: 'Explore our work',
    ctaHref: '/portfolio',
    bannerImage: '/img/banner3.webp',
  },
];

export const coreServices = [
  {
    id: 'motion-graphics',
    icon: '/img/icons/si-1.png',
    title: 'Motion graphics',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    id: 'scriptwriting-editing',
    icon: '/img/icons/si-2.png',
    title: 'Scriptwriting and editing',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    id: 'video-distribution',
    icon: '/img/icons/si-3.png',
    title: 'Video distribution',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    id: 'video-hosting',
    icon: '/img/icons/si-4.png',
    title: 'Video hosting',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
];

export const fullServicesList = [
  {
    icon: '/img/icons/si-2.png',
    title: 'Scriptwriting and editing',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    icon: '/img/icons/si-1.png',
    title: 'Motion graphics',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    icon: '/img/icons/si-2.png',
    title: 'Commercial & Broadcast Filming',
    description:
      'Full-crew on-location cinematography, lighting, and multi-camera production tailored for high-impact commercial campaigns.',
  },
  {
    icon: '/img/icons/si-3.png',
    title: 'Video distribution',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    icon: '/img/icons/si-4.png',
    title: 'Video hosting',
    description:
      'Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.',
  },
  {
    icon: '/img/icons/si-4.png',
    title: 'Color Grading & Sound Design',
    description:
      'Cinema-grade color correction, spatial audio mixing, and custom foley engineered to elevate brand recall.',
  },
];

export const homeWorkItems = [
  {
    id: 1,
    sizeClass: 'wide__item',
    image: '/img/work/work-1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 2,
    sizeClass: 'small__item',
    image: '/img/work/work-2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Urban Street Documentary',
    tags: ['Film', 'Color'],
  },
  {
    id: 3,
    sizeClass: 'small__item',
    image: '/img/work/work-3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Acoustic Live Session',
    tags: ['Music', 'Live'],
  },
  {
    id: 4,
    sizeClass: 'large__item',
    image: '/img/work/work-4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 5,
    sizeClass: 'small__item',
    image: '/img/work/work-5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Aerial Coastline Reel',
    tags: ['Drone', '4K'],
  },
  {
    id: 6,
    sizeClass: 'small__item',
    image: '/img/work/work-6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Studio Portrait Campaign',
    tags: ['Photography', 'Brand'],
  },
  {
    id: 7,
    sizeClass: 'wide__item',
    image: '/img/work/work-7.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
];

export const portfolioCategories = [
  { key: '*', label: 'All' },
  { key: 'branding', label: 'Branding' },
  { key: 'digital-marketing', label: 'Digital marketing' },
  { key: 'web', label: 'Web' },
  { key: 'photography', label: 'Photography' },
  { key: 'ecommerce', label: 'eCommerce' },
];

export const portfolioItems = [
  {
    id: 1,
    category: 'branding',
    image: '/img/portfolio/portfolio-1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 2,
    category: 'digital-marketing',
    image: '/img/portfolio/portfolio-2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    subtitle: 'Photography',
  },
  {
    id: 3,
    category: 'web',
    image: '/img/portfolio/portfolio-3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 4,
    category: 'photography',
    image: '/img/portfolio/portfolio-4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 5,
    category: 'ecommerce',
    image: '/img/portfolio/portfolio-5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    subtitle: 'Photography',
  },
  {
    id: 6,
    category: 'branding',
    image: '/img/portfolio/portfolio-6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 7,
    category: 'web',
    image: '/img/portfolio/portfolio-7.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
  {
    id: 8,
    category: 'photography',
    image: '/img/portfolio/portfolio-8.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    subtitle: 'Photography',
  },
  {
    id: 9,
    category: 'ecommerce',
    image: '/img/portfolio/portfolio-9.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'VIP Auto Tires & Service',
    tags: ['eCommerce', 'Magento'],
  },
];

export const counterStats = [
  { icon: '/img/icons/ci-1.png', value: 230, label: 'Completed Projects', modifier: '' },
  { icon: '/img/icons/ci-2.png', value: 1068, label: 'Happy clients', modifier: 'second__item' },
  { icon: '/img/icons/ci-3.png', value: 230, label: 'Perspective clients', modifier: 'third__item' },
  { icon: '/img/icons/ci-4.png', value: 230, label: 'Awards & Features', modifier: 'four__item' },
];

export const teamMembers = [
  { name: 'AMANDA STONE', role: 'Lead Videographer', image: '/img/team/team-1.jpg', modifier: '' },
  { name: 'CLAIRE BENNETT', role: 'Creative Director', image: '/img/team/team-2.jpg', modifier: 'team__item--second' },
  { name: 'SOPHIA CARTER', role: 'Motion Designer', image: '/img/team/team-3.jpg', modifier: 'team__item--third' },
  { name: 'ELENA BROOKS', role: 'Senior Video Editor', image: '/img/team/team-4.jpg', modifier: 'team__item--four' },
];

export const testimonials = [
  {
    text: 'Delivers such a great service that it can benefit all kinds of people from any number of industries.',
    author: 'Krista Attorn',
    role: 'Web Designer',
    avatar: '/img/testimonial/ta-1.jpg',
  },
  {
    text: 'Videographer delivers such a great service that it can benefit all kinds of people from any number.',
    author: 'Elena Vance',
    role: 'Brand Strategist',
    avatar: '/img/testimonial/ta-2.jpg',
  },
  {
    text: 'Videographer delivers such a great service that it can benefit all kinds of people from any number.',
    author: 'Maya Lin',
    role: 'Marketing Lead',
    avatar: '/img/testimonial/ta-3.jpg',
  },
  {
    text: 'Delivers such a great service that it can benefit all kinds of people from any number of industries.',
    author: 'Krista Attorn',
    role: 'Web Designer',
    avatar: '/img/testimonial/ta-1.jpg',
  },
];

export const blogPosts = [
  {
    slug: 'what-makes-users-want-to-share-a-video-on-social-media',
    title: 'What Makes Users Want to Share a Video on Social Media?',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Krista Starkes',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Social Media', 'Video Marketing', 'Production'],
    paragraphs: [
      'Videos with a wow factor are always more shareable than those without it. The wow factor is hard to define, but it generally refers to any content that makes viewers think, “Wow!” For example, consider those viral videos of athletes making insanely difficult basketball trick shots, such as shooting a basket while doing a backwards flip on a trampoline.',
      'That’s the kind of catchy content that makes people want to share it with their friends. With a little clever marketing, you can put that wow factor to work for your business’ videos.',
    ],
    quote: {
      text: 'Create horizontal, square and vertical videos that are ready to be exported to your Instagram video stories and posts. Perfect for any social network!',
      author: 'Max Desmarais',
    },
    closingParagraphs: [
      'An average Internet user watches about 1.5 hours of online video every day. This means that video can be a powerful marketing tool for getting your message before the eyes of millions of people. However, not all videos are created equal.',
      'Some of them are inherently more shareable on social media than others. Here’s a quick look at how to make users want to share your videos on social media.',
    ],
  },
  {
    slug: 'bumper-ads-how-to-tell-a-story-in-6-seconds',
    title: 'Bumper Ads: How to Tell a Story in 6 Seconds',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Max Desmarais',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Advertising', 'Bumper Ads', 'Storytelling'],
    paragraphs: [
      'Six seconds is all you have to capture attention before a viewer moves on. Effective bumper ads strip away slow build-ups and open directly on visual tension, bold typography, and unmistakable brand identity.',
      'By focusing on a single emotional beat or product payoff, brands can turn micro-spots into memorable touchpoints across YouTube and social feeds.',
    ],
    quote: {
      text: 'Constraints sharpen creativity. When every frame counts, six seconds is plenty of time to leave an impression.',
      author: 'Max Desmarais',
    },
    closingParagraphs: [
      'Start with your strongest visual hook in the first 1.5 seconds and reinforce the message with crisp sound design that works even on mobile speakers.',
    ],
  },
  {
    slug: 'recruitment-marketing-for-the-digital-age-a-definitive-guide',
    title: 'Recruitment Marketing for the Digital Age: A Definitive Guide',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Krista Starkes',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Recruitment', 'Employer Brand', 'Corporate Video'],
    paragraphs: [
      'Top talent evaluates company culture long before submitting an application. Authentic behind-the-scenes culture films give prospective hires an honest window into your team and workspace.',
      'Replacing static job descriptions with employee-led video stories consistently boosts qualified candidate engagement.',
    ],
    quote: {
      text: 'People join people. Showing real team members in their element builds instant trust.',
      author: 'Amanda Stone',
    },
    closingParagraphs: [
      'Pair short vertical cuts for LinkedIn with a flagship culture video on your careers landing page for maximum reach.',
    ],
  },
  {
    slug: 'say-bonjour-ola-and-guten-tag-to-our-new-team-members',
    title: 'Say Bonjour! Ola! & Guten Tag! to Our New Team Members',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Krista Starkes',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Studio News', 'Team', 'Culture'],
    paragraphs: [
      'As our international commercial and broadcast slate grows, we are thrilled to welcome new cinematographers, motion designers, and post-production specialists to the Videograph studio.',
    ],
    quote: {
      text: 'Diverse creative perspectives elevate every frame we deliver for our clients worldwide.',
      author: 'Matt Hobbs',
    },
    closingParagraphs: [
      'Explore our updated team showcase and reach out to collaborate on your next global production.',
    ],
  },
  {
    slug: 'pay-per-click-marketing-a-nuts-and-bolts-guide',
    title: 'Pay-Per-Click Marketing: A ‘Nuts & Bolts’ Guide',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Max Desmarais',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['PPC', 'Video Ads', 'Conversion'],
    paragraphs: [
      'Combining high-converting video creatives with targeted PPC campaigns lowers acquisition costs while increasing landing page dwell time.',
    ],
    quote: {
      text: 'A great video ad earns the click; a focused landing experience converts it.',
      author: 'Max Desmarais',
    },
    closingParagraphs: [
      'Test multiple opening three-second hooks to identify which visual narrative resonates best with your target audience.',
    ],
  },
  {
    slug: 'vital-launches-new-university-website-design',
    title: 'Vital Launches New University Website Design for Campus Media',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Krista Starkes',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Web Design', 'Education', 'Video Integration'],
    paragraphs: [
      'Modern higher-education portals rely heavily on lightweight hero video loops and interactive campus tours to engage prospective students.',
    ],
    quote: {
      text: 'Fast-loading video storytelling transforms how students experience a campus online.',
      author: 'Cael Jones',
    },
    closingParagraphs: [
      'Optimizing video compression and lazy-loading ensures fast Core Web Vitals without sacrificing visual fidelity.',
    ],
  },
  {
    slug: 'how-and-when-to-write-a-press-release-best-practices',
    title: 'How and When to Write a Press Release: Best Practices',
    date: 'Jan 03, 2020',
    isoDate: '2020-01-03',
    author: 'Krista Starkes',
    commentsCount: '05 Comment',
    excerpt:
      'We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['PR', 'Media Outreach', 'Branding'],
    paragraphs: [
      'Embedding broadcast-ready B-roll and press kits directly into your digital media releases gives journalists everything they need to cover your launch.',
    ],
    quote: {
      text: 'Make it effortless for editors to tell your story with high-resolution visuals ready on day one.',
      author: 'Krista Starkes',
    },
    closingParagraphs: [
      'Keep headlines factual, lead with the core news hook, and include downloadable media assets.',
    ],
  },
];
