import reviewedDescriptions from "../data/blog-image-alt.json";

export function reviewedBlogImageAlt(image?: string): string | undefined {
  if (!image) return undefined;
  const descriptions: Record<string, { alt: string }> = reviewedDescriptions;
  return descriptions[image]?.alt;
}

export function hasLegacyImageContactFooter(image?: string): boolean {
  const descriptions: Record<string, { hideLegacyContactFooter: boolean }> = reviewedDescriptions;
  return !!image && !!descriptions[image]?.hideLegacyContactFooter;
}
