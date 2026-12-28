export const siteConfig = {
  name: 'FM Media',
  legalName: 'FM Media',
  url: process.env.NEXT_PUBLIC_SITE_URL,
  description:
    'Professional videography in the UAE for events, businesses, and brands, backed by nearly a decade of hands-on experience.',
  keywords: [
    'UAE videographer',
    'videography in the UAE',
    'event videography UAE',
    'corporate video production UAE',
    'brand films UAE',
    'video editing UAE',
  ],
};

export const heroSlides = [
  {
    subtitle: 'Professional Videography Across the UAE',
    title: 'Stories That Move People',
    ctaText: 'View the portfolio',
    ctaHref: '/portfolio',
    bannerImage: '/img/banner1.webp',
  },
  {
    subtitle: 'Corporate & Industrial Films',
    title: 'Show the Work Behind Your Brand',
    ctaText: 'Explore services',
    ctaHref: '/services',
    bannerImage: '/img/banner2.webp',
  },
  {
    subtitle: 'Events, Brands & Social Content',
    title: 'From Live Moments to Lasting Films',
    ctaText: 'Start a project',
    ctaHref: '/contact',
    bannerImage: '/img/banner3.webp',
  },
];

export const coreServices = [
  {
    id: 'event-videography',
    icon: '/img/icons/si-1.png',
    title: 'Event videography',
    description:
      'Thoughtful coverage of conferences, launches, celebrations, and live events, shaped into a clear, engaging film.',
  },
  {
    id: 'corporate-films',
    icon: '/img/icons/si-2.png',
    title: 'Corporate & industrial films',
    description:
      'Showcase your people, process, and expertise with professional video made for customers, teams, and partners.',
  },
  {
    id: 'brand-video',
    icon: '/img/icons/si-3.png',
    title: 'Brand & promotional video',
    description:
      'Bring a product, service, or campaign to life with purposeful visuals and a story built around your message.',
  },
  {
    id: 'editing-post-production',
    icon: '/img/icons/si-4.png',
    title: 'Editing & post-production',
    description:
      'Turn carefully selected footage into a polished final film, with colour, sound, and platform-ready versions.',
  },
];

export const fullServicesList = [
  {
    icon: '/img/icons/si-2.png',
    title: 'Event videography',
    description:
      'Capture the atmosphere and key moments at conferences, launches, celebrations, and live events across the UAE.',
  },
  {
    icon: '/img/icons/si-1.png',
    title: 'Corporate & industrial video',
    description:
      'Present your people, workplace, process, and expertise in a clear, professional film for your business.',
  },
  {
    icon: '/img/icons/si-2.png',
    title: 'Brand & promotional films',
    description:
      'Build a visual story around your product or service for websites, campaigns, presentations, and social channels.',
  },
  {
    icon: '/img/icons/si-3.png',
    title: 'Interviews & testimonials',
    description:
      'Record natural, well-framed conversations that help communicate experience, ideas, and customer stories.',
  },
  {
    icon: '/img/icons/si-4.png',
    title: 'Editing & colour grading',
    description:
      'Shape the footage into a cohesive film with considered pacing, balanced colour, clean audio, and titles.',
  },
  {
    icon: '/img/icons/si-4.png',
    title: 'Social media video',
    description:
      'Adapt your video into concise vertical, square, or widescreen edits for the platforms your audience uses.',
  },
];

export const homeWorkItems = [
  {
    id: 1,
    sizeClass: 'wide__item',
    image: '/img/work/work-1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Live Event Highlights',
    tags: ['Event videography', 'Highlights'],
  },
  {
    id: 2,
    sizeClass: 'small__item',
    image: '/img/work/work-2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Corporate Brand Story',
    tags: ['Corporate', 'Brand film'],
  },
  {
    id: 3,
    sizeClass: 'small__item',
    image: '/img/work/work-3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Product & Lifestyle Film',
    tags: ['Product', 'Promotional'],
  },
  {
    id: 4,
    sizeClass: 'large__item',
    image: '/img/work/work-4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Conference Coverage',
    tags: ['Events', 'Conference'],
  },
  {
    id: 5,
    sizeClass: 'small__item',
    image: '/img/work/work-5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Location & Destination Film',
    tags: ['Locations', 'Storytelling'],
  },
  {
    id: 6,
    sizeClass: 'small__item',
    image: '/img/work/work-6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Interview & Company Profile',
    tags: ['Interview', 'Corporate'],
  },
  {
    id: 7,
    sizeClass: 'wide__item',
    image: '/img/work/work-7.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Short-Form Social Content',
    tags: ['Social video', 'Campaign'],
  },
];

export const portfolioCategories = [
  { key: '*', label: 'All' },
  { key: 'events', label: 'Events' },
  { key: 'corporate', label: 'Corporate' },
  { key: 'brand', label: 'Brand & product' },
  { key: 'interviews', label: 'Interviews' },
  { key: 'social', label: 'Social video' },
];

export const portfolioItems = [
  {
    id: 1,
    category: 'events',
    image: '/img/portfolio/portfolio-1.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Live Event Highlights',
    tags: ['Event videography', 'Highlights'],
  },
  {
    id: 2,
    category: 'corporate',
    image: '/img/portfolio/portfolio-2.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Corporate Brand Story',
    tags: ['Corporate', 'Brand film'],
  },
  {
    id: 3,
    category: 'brand',
    image: '/img/portfolio/portfolio-3.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Product Campaign Film',
    tags: ['Product', 'Promotional'],
  },
  {
    id: 4,
    category: 'interviews',
    image: '/img/portfolio/portfolio-4.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Interview & Company Profile',
    tags: ['Interview', 'Corporate'],
  },
  {
    id: 5,
    category: 'social',
    image: '/img/portfolio/portfolio-5.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Short-Form Social Content',
    tags: ['Social video', 'Campaign'],
  },
  {
    id: 6,
    category: 'events',
    image: '/img/portfolio/portfolio-6.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Conference & Launch Coverage',
    tags: ['Events', 'Conference'],
  },
  {
    id: 7,
    category: 'corporate',
    image: '/img/portfolio/portfolio-7.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Workplace & Operations Film',
    tags: ['Industrial', 'Corporate'],
  },
  {
    id: 8,
    category: 'brand',
    image: '/img/portfolio/portfolio-8.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Brand Story Film',
    tags: ['Brand', 'Storytelling'],
  },
  {
    id: 9,
    category: 'social',
    image: '/img/portfolio/portfolio-9.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    title: 'Social Campaign Cutdowns',
    tags: ['Social video', 'Campaign'],
  },
];

export const counterStats = [
  { icon: '/img/icons/ci-1.png', value: 10, label: 'Nearly 10 years of UAE experience', modifier: '' },
  { icon: '/img/icons/ci-2.png', value: 3, label: 'Stages: plan, film, and edit', modifier: 'second__item' },
  { icon: '/img/icons/ci-3.png', value: 4, label: 'Core videography services', modifier: 'third__item' },
  { icon: '/img/icons/ci-4.png', value: 1, label: 'Clear creative point of contact', modifier: 'four__item' },
];

export const productionFocus = [
  { name: 'Live Events', role: 'Conferences, launches, and milestone moments', image: '/img/team/team-1.jpg', modifier: '' },
  { name: 'Corporate Films', role: 'Company stories, interviews, and workplace films', image: '/img/team/team-2.jpg', modifier: 'team__item--second' },
  { name: 'Brand Content', role: 'Promotional campaigns and product visuals', image: '/img/team/team-3.jpg', modifier: 'team__item--third' },
  { name: 'Post-Production', role: 'Editing, colour, sound, and platform-ready versions', image: '/img/team/team-4.jpg', modifier: 'team__item--four' },
];

export const productionApproach = [
  {
    title: 'Plan with purpose',
    description: 'We start with your audience, message, location, and deliverables to shape a practical shoot plan.',
  },
  {
    title: 'Capture the story',
    description: 'On the day, we focus on the people, details, and moments that make your story feel genuine.',
  },
  {
    title: 'Deliver a polished film',
    description: 'Editing, colour, sound, and the right formats bring the footage together for its intended use.',
  },
];

export const blogPosts = [
  {
    slug: 'planning-event-video-uae',
    title: 'Planning Event Videography in the UAE',
    author: 'FM Media',
    excerpt:
      'A practical guide to planning event video coverage, from the first brief and venue access to the final highlight film.',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Event videography', 'UAE', 'Planning'],
    paragraphs: [
      'Good event coverage starts before the cameras arrive. Share the event schedule, venue details, key speakers, and the moments that matter most. This helps the videographer plan where to be and what to capture without interrupting the experience.',
      'For UAE venues, confirm filming access, setup times, and any location-specific permissions with the organiser in advance. If interviews or speeches are important, plan for clean audio and allow a little time to record them without background noise.',
    ],
    closingParagraphs: [
      'Think about how the finished video will be used. A recap for your website, short social edits, and internal highlights may need different durations and framing. Agreeing on deliverables early keeps the shoot focused and the edit useful.',
      'With a clear brief and realistic schedule, event videography can preserve the atmosphere of the day and give your audience a concise way to experience it afterward.',
    ],
  },
  {
    slug: 'corporate-video-production-uae',
    title: 'Making a Corporate Video Clear and Human',
    author: 'FM Media',
    excerpt:
      'How to shape a corporate film around your people, purpose, and audience instead of a list of talking points.',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Corporate video', 'Storytelling', 'UAE'],
    paragraphs: [
      'A useful corporate video has one clear purpose. Before filming, decide who needs to watch it and what you want them to understand or do. That decision helps keep the script, interview questions, and final edit focused.',
      'People bring a business story to life. Choose speakers who know the subject, give them time to feel comfortable, and use prompts that encourage natural answers rather than memorised lines. Supporting footage of real work can add context without distracting from the message.',
    ],
    closingParagraphs: [
      'Plan the film for where it will appear: a website introduction may need a different opening and length than an internal presentation or a social post. Captions and clean audio also help make the message easier to follow.',
      'A considered brief, relaxed interviews, and purposeful editing can make a corporate film feel polished while still sounding like your business.',
    ],
  },
  {
    slug: 'brand-video-storytelling',
    title: 'Building a Brand Film Around a Real Story',
    author: 'FM Media',
    excerpt:
      'A few practical ways to turn your brand message into a focused film with visuals that feel genuine and memorable.',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Brand films', 'Storytelling', 'Video production'],
    paragraphs: [
      'A brand film does not need to explain everything at once. Start with one idea your audience should remember, then choose the people, places, and details that make that idea tangible.',
      'A simple outline can keep production on track: introduce the need, show how you respond, and close with the result or next step. Keep the language natural and let the visuals support what is being said.',
    ],
    closingParagraphs: [
      'Think about the final destinations before the shoot. A widescreen website film and short mobile edits may call for different framing, so allow room in the shot list to capture both.',
      'When the message is specific and the images feel true to the business, the finished film has a stronger foundation for use across your website and campaigns.',
    ],
  },
  {
    slug: 'getting-more-from-event-footage',
    title: 'Getting More From a Single Video Shoot',
    author: 'FM Media',
    excerpt:
      'Plan the shot list and deliverables together to make event, brand, or corporate footage useful across more than one channel.',
    heroImage: '/img/blog/blog-hero.jpg',
    tags: ['Video planning', 'Social media', 'Editing'],
    paragraphs: [
      'A shoot can produce more than one finished edit when the intended uses are discussed up front. List the essential film, shorter cutdowns, interview moments, and any vertical or square versions you may need.',
      'Build variety into the coverage: wide views establish a location, medium shots show interactions, and details add texture. For interviews, allow space before and after each answer so the editor can shape clean transitions.',
    ],
    closingParagraphs: [
      'Not every clip belongs in every format. Select the moments that suit each audience and keep captions, titles, and framing readable on the devices where the video will be watched.',
      'A little planning before filming makes post-production more efficient and gives your team a useful set of edits from the same production day.',
    ],
  },
];
