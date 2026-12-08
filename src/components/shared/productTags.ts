/**
 * Product tags: forum tags that end in "-blog" or "-video", for example
 * "identityiq-blog". The blog and the video library show them as product
 * filters, and readers can subscribe to them. Readers cannot subscribe to
 * other tags, because a tag such as "workflows" also follows forum posts.
 *
 * A new product needs only a new tag on the forum. The site finds it by the
 * ending of its name.
 */

const PRODUCT_TAG = /^(.+)-(blog|video)$/;

/**
 * Words with a special spelling. Other words start with a capital letter, so
 * "access-platform-blog" shows as "Access Platform". Add a word here only
 * when that default is wrong.
 */
const SPELLING: Record<string, string> = {
  sailpoint: 'SailPoint',
  identityiq: 'IdentityIQ',
  nerm: 'NERM',
};

export function isProductTag(tag: string): boolean {
  return PRODUCT_TAG.test(tag);
}

/** The product name of a product tag: "sailpoint-identity-security-blog" gives "SailPoint Identity Security". */
export function productName(tag: string): string {
  const match = tag.match(PRODUCT_TAG);
  if (!match) return tag;
  return match[1]
    .split('-')
    .filter(Boolean)
    .map((word) => SPELLING[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** The text to show for any tag: the product name for a product tag, else the tag. */
export function tagLabel(tag: string): string {
  return isProductTag(tag) ? productName(tag) : tag;
}

/** The product tags first, then the other tags, each group in its first order. */
export function productsFirst(tags: string[]): string[] {
  return [...tags.filter(isProductTag), ...tags.filter((tag) => !isProductTag(tag))];
}
