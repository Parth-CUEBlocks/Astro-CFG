// src/lib/seo.ts
import { client } from './contentful';

export async function getSeoMetadata(pathname: string, defaults?: { title?: string; description?: string }) {
  const currentUrl = pathname.replace(/\/$/, '') || '/';

  try {
    const response = await client.getEntries({
      content_type: "pagesTitleAndDescription",
      "fields.pageUrl": currentUrl,
      limit: 1,
    });

    const pageData = response.items[0]?.fields;

    return {
      title: (pageData?.pageTitle as string) || defaults?.title || "Ecommerce Agency helping B Corps & Brands use Business as a Force for Good",
      description: (pageData?.pageMetaDescription as string) || defaults?.description || "We leverage eCommerce for Purpose. If you're a B Corp, or your initiatives resonate with health, zero waste, ethical sourcing, & planet-positive values, let's work together to amplify your online presence.",
    };
  } catch (error) {
    console.error(`SEO Fetch Error on ${currentUrl}:`, error);
    return {
      title: defaults?.title || "Ecommerce Agency helping B Corps & Brands use Business as a Force for Good",
      description: defaults?.description || "We leverage eCommerce for Purpose. If you're a B Corp, or your initiatives resonate with health, zero waste, ethical sourcing, & planet-positive values, let's work together to amplify your online presence.",
    };
  }
}