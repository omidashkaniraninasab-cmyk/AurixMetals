// app/sitemap.js
import { blogPosts, getAllCategories } from './data/blog-posts';

export default function sitemap() {
  const baseUrl = 'https://aurixmetals.ir';

  // ===== صفحات استاتیک =====
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/hero-bg.jpg`,
        `${baseUrl}/images/aurix/process/thermal.jpg`,
        `${baseUrl}/images/aurix/services/fire-assay.jpg`,
      ],
    },
    {
      url: `${baseUrl}/qalkari`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [
        `${baseUrl}/images/aurix/process/thermal.jpg`,
        `${baseUrl}/images/aurix/services/fire-assay.jpg`,
      ],
    },
    {
      url: `${baseUrl}/qalkari/what-is-qalkari`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/aurix/process/chemical.jpg`,
        `${baseUrl}/images/aurix/process/thermal.jpg`,
      ],
    },
    {
      url: `${baseUrl}/qalkari/tehran`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [`${baseUrl}/images/hero-bg.jpg`],
    },
    {
      url: `${baseUrl}/services/gold-extraction`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [
        `${baseUrl}/images/aurix/methods/cyanide.jpg`,
        `${baseUrl}/images/aurix/methods/non-cyanide.jpg`,
      ],
    },
    {
      url: `${baseUrl}/services/e-waste-recycling`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${baseUrl}/images/aurix/services/waste-recycling.jpg`],
    },
    {
      url: `${baseUrl}/services/fire-assay`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${baseUrl}/images/aurix/services/fire-assay.jpg`],
    },
   {
  url: `${baseUrl}/services/platinum-group`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.9,
  images: [
    `${baseUrl}/images/aurix/services/platinum-group.jpg`,
    `${baseUrl}/images/aurix/services/platinum.jpg`,
    `${baseUrl}/images/aurix/services/palladium.jpg`,
    `${baseUrl}/images/aurix/services/rhodium.jpg`,
    `${baseUrl}/images/aurix/services/iridium.jpg`,
  ],
},
    {
      url: `${baseUrl}/services/rhodium`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [`${baseUrl}/images/aurix/services/rhodium.jpg`],
    },
    {
      url: `${baseUrl}/services/iridium`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [`${baseUrl}/images/aurix/services/iridium.jpg`],
    },
    {
  url: `${baseUrl}/services/palladium`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.85,
  images: [`${baseUrl}/images/aurix/services/palladium.jpg`],
},
{
  url: `${baseUrl}/services/platinum`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.85,
  images: [`${baseUrl}/images/aurix/services/platinum.jpg`],
},
{
  url: `${baseUrl}/services/gold`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.9,
  images: [`${baseUrl}/images/aurix/services/gold.jpg`],
},
{
  url: `${baseUrl}/services`,
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.95,
  images: [
    `${baseUrl}/images/aurix/services/gold.jpg`,
    `${baseUrl}/images/aurix/services/silver.jpg`,
    `${baseUrl}/images/aurix/services/fire-assay.jpg`,
  ],
},
{
  url: `${baseUrl}/services/methods`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.9,
  images: [
    `${baseUrl}/images/aurix/methods/thermal.jpg`,
    `${baseUrl}/images/aurix/methods/cyanide.jpg`,
    `${baseUrl}/images/aurix/methods/non-cyanide.jpg`,
  ],
},
{
  url: `${baseUrl}/services/pyrometallurgy`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.85,
  images: [`${baseUrl}/images/aurix/process/thermal.jpg`],
},
{
  url: `${baseUrl}/services/silver`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.9,
  images: [`${baseUrl}/images/aurix/services/silver.jpg`],
},
{
  url: `${baseUrl}/services/gemstone-separation`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.85,
  images: [`${baseUrl}/images/aurix/gemstone/gemstone.jpg`],
},
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${baseUrl}/images/about-team.jpg`],
    },
    {
  url: `${baseUrl}/gallery`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.8,
  images: [
    `${baseUrl}/images/aurix/process/thermal.jpg`,
    `${baseUrl}/images/aurix/services/fire-assay.jpg`,
    `${baseUrl}/images/aurix/gemstone/gemstone.jpg`,
  ],
},
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${baseUrl}/images/hero-bg.jpg`],
    },
    {
  url: `${baseUrl}/shop`,
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.85,
  images: [`${baseUrl}/images/aurix/products/copper-sulfate.jpg`],
},
    {
      url: `${baseUrl}/cooperation`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${baseUrl}/images/hero-bg.jpg`],
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: blogPosts.slice(0, 3).map((post) => `${baseUrl}${post.image}`),
    },
    {
  url: `${baseUrl}/blog/search`,
  lastModified: new Date(),
  changeFrequency: 'monthly',
  priority: 0.6,
},
  ];

  // ===== صفحات مقالات (داینامیک) =====
  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
    images: [`${baseUrl}${post.image}`],
  }));

  // ===== صفحات دسته‌بندی =====
const categoryPages = getAllCategories().map((cat) => ({
  url: `${baseUrl}/blog/category/${cat.slug}`,
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.75,
}));

 return [...staticPages, ...blogPages, ...categoryPages];
}