import type { Metadata } from "next";
import { blogSection, type BlogConfig } from "@/config/blogs";
import { productLines, type ProductLine } from "@/config/lines";
import { specRows, type Bean } from "@/config/beans";
import type { Article } from "@/lib/blog";
import { siteConfig } from "@/config/site";
import { routes } from "@/lib/routes";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/**
 * Full metadata for an inner page. Nested `openGraph`/`twitter` objects replace
 * (not merge with) the layout's, so every page must repeat the shared fields.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
  /** Blog posts: Open Graph "article" with dates and author. */
  article?: { publishedTime: string; modifiedTime?: string; author: string };
}): Metadata {
  // Search results show ~60 characters: keep " | <brand>" only when it fits.
  const branded = `${title} | ${siteConfig.shortName}`;
  const fullTitle = branded.length <= 60 ? branded : title;
  // Pages without their own photo share the site image (app/opengraph-image.tsx); without this, the
  // page's openGraph object replaces the layout's and the image is lost.
  const ogImage = image ?? { src: "/opengraph-image", alt: siteConfig.name };
  const shared = {
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: path,
    title: fullTitle,
    description,
    images: [{ url: ogImage.src, alt: ogImage.alt }],
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    ...(article && { authors: [{ name: article.author }] }),
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          authors: [article.author],
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.src] },
  };
}

const organizationId = absoluteUrl("/#organization");

export function organizationJsonLd() {
  const social = siteConfig.social;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: absoluteUrl(),
    logo: absoluteUrl("/icon.svg"),
    slogan: siteConfig.business.slogan,
    description: siteConfig.seo.description,
    areaServed: { "@type": "Country", name: siteConfig.business.areaServed },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.business.address.street,
      addressLocality: siteConfig.business.address.locality,
      addressRegion: siteConfig.business.address.region,
      postalCode: siteConfig.business.address.postalCode,
      addressCountry: siteConfig.business.address.country,
    },
    telephone: siteConfig.business.phone,
    sameAs: [
      social.instagram,
      social.tiktok,
      social.facebook,
      social.x,
      social.linkedin,
      social.mercadoLibre,
      social.amazon,
    ],
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#local-business"),
    name: siteConfig.name,
    description: siteConfig.seo.description,
    url: absoluteUrl(),
    telephone: siteConfig.business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.business.address.street,
      addressLocality: siteConfig.business.address.locality,
      addressRegion: siteConfig.business.address.region,
      postalCode: siteConfig.business.address.postalCode,
      addressCountry: siteConfig.business.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "16:00",
    },
    priceRange: "$$",
    areaServed: { "@type": "Country", name: siteConfig.business.areaServed },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl(),
    inLanguage: siteConfig.lang,
    publisher: { "@id": organizationId },
  };
}

export function catalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: siteConfig.home.linesHeading,
    itemListElement: productLines.map((line, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: line.name,
      url: absoluteUrl(routes.line(line.slug)),
    })),
  };
}

export function productLineJsonLd(line: ProductLine) {
  const url = absoluteUrl(routes.line(line.slug));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: line.name,
      description: line.description,
      category: "Café tostado",
      url,
      image: line.image
        ? absoluteUrl(line.image.src)
        : absoluteUrl(`${routes.line(line.slug)}/opengraph-image`),
      brand: { "@type": "Brand", name: siteConfig.shortName },
      manufacturer: { "@id": organizationId },
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "MXN",
        price: line.pricePerKg,
        priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": organizationId },
        unitText: "kg",
      },
    },
    breadcrumbJsonLd([
      { name: siteConfig.line.breadcrumbRoot, path: routes.home },
      { name: line.name, path: routes.line(line.slug) },
    ]),
  ];
}

/** Ficha técnica: the coffee as a Product (no offer: the page shows no price) plus its breadcrumb. */
export function beanJsonLd(bean: Bean, description: string) {
  const url = absoluteUrl(routes.ficha(bean.slug));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: bean.name,
      description,
      category: "Café tostado",
      url,
      image: absoluteUrl(bean.image.src),
      brand: { "@type": "Brand", name: siteConfig.shortName },
      manufacturer: { "@id": organizationId },
      additionalProperty: specRows(bean).map((spec) => ({ "@type": "PropertyValue", name: spec.label, value: spec.value })),
    },
    breadcrumbJsonLd([
      { name: siteConfig.shortName, path: routes.home },
      { name: bean.name, path: routes.ficha(bean.slug) },
    ]),
  ];
}

function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      // Nested `item` with `name` so Google Rich Results name each crumb (avoids "Unnamed item").
      item: {
        "@id": absoluteUrl(item.path),
        name: item.name,
      },
    })),
  };
}

export function blogIndexJsonLd(articles: Article[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${blogSection.title} · ${siteConfig.shortName}`,
      description: blogSection.description,
      url: absoluteUrl(routes.blogs),
      inLanguage: siteConfig.lang,
      publisher: { "@id": organizationId },
      blogPost: articles.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        url: absoluteUrl(routes.article(a.blog, a.slug)),
        datePublished: a.date,
      })),
    },
    breadcrumbJsonLd([
      { name: siteConfig.shortName, path: routes.home },
      { name: blogSection.name, path: routes.blogs },
    ]),
  ];
}

export function blogJsonLd(blog: BlogConfig, articles: Article[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${blog.title} · ${blogSection.name} ${siteConfig.shortName}`,
      description: blog.description,
      url: absoluteUrl(routes.blog(blog.slug)),
      inLanguage: siteConfig.lang,
      publisher: { "@id": organizationId },
      blogPost: articles.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        url: absoluteUrl(routes.article(a.blog, a.slug)),
        datePublished: a.date,
      })),
    },
    breadcrumbJsonLd([
      { name: siteConfig.shortName, path: routes.home },
      { name: blogSection.name, path: routes.blogs },
      { name: blog.title, path: routes.blog(blog.slug) },
    ]),
  ];
}

export function articleJsonLd(article: Article, blog: BlogConfig) {
  const url = absoluteUrl(routes.article(article.blog, article.slug));
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      url,
      mainEntityOfPage: url,
      datePublished: article.date,
      dateModified: article.updated ?? article.date,
      inLanguage: siteConfig.lang,
      author: { "@type": "Person", name: article.author },
      publisher: { "@id": organizationId },
      ...(article.image && { image: absoluteUrl(article.image.src) }),
    },
    breadcrumbJsonLd([
      { name: siteConfig.shortName, path: routes.home },
      { name: blogSection.name, path: routes.blogs },
      { name: blog.title, path: routes.blog(blog.slug) },
      { name: article.title, path: routes.article(article.blog, article.slug) },
    ]),
  ];
}
