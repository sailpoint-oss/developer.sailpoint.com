import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import RichText from '../community/RichText';
import {useReleaseFeed} from './feed';
import type {ChangeKind, ReleaseChange, ReleaseProduct} from './types';
import {KIND_LABELS} from './types';
import styles from './releaseNotes.module.css';

/** The landing page filtered to one product, for example /release-notes/saas?product=Connectivity&area=Workday. */
export function productPath(
  feedPath: string,
  product: Pick<ReleaseProduct, 'family'> & Partial<Pick<ReleaseProduct, 'area'>>,
): string {
  const params = new URLSearchParams({product: product.family});
  if (product.area) params.set('area', product.area);
  return `${feedPath}?${params.toString()}`;
}

const KIND_CLASS: Record<ChangeKind, string> = {
  feature: styles.kindFeature,
  enhancement: styles.kindEnhancement,
  fix: styles.kindFix,
  other: styles.kindOther,
};

/** "Fix", or with a count "3 Fixes". */
export function KindBadge({kind, count}: {kind: ChangeKind; count?: number}): JSX.Element {
  const {one, many} = KIND_LABELS[kind];
  const label = count === undefined ? one : `${count} ${count === 1 ? one : many}`;
  return <span className={clsx(styles.kind, KIND_CLASS[kind])}>{label}</span>;
}

/**
 * One change: its kind, products, issue ID and description. The products
 * link to the landing page filtered to that product. `href` is the address
 * of the change on its note page.
 */
export default function ChangeItem({
  change,
  href,
  id,
}: {
  change: ReleaseChange;
  href: string;
  /** The element id. The note page sets it, so that links to the change scroll to it. */
  id?: string;
}): JSX.Element {
  const feed = useReleaseFeed();
  return (
    <article id={id} className={styles.change}>
      <div className={styles.changeHead}>
        <KindBadge kind={change.kind} />
        <span className={styles.products}>
          {change.products.map((product) => (
            <Link key={product.name} to={productPath(feed.path, product)} className={styles.product} title={`All changes for ${product.name}`}>
              <span className={styles.family}>{product.family}</span>
              {product.area && <span className={styles.area}>{product.area}</span>}
            </Link>
          ))}
        </span>
        {change.issue && (
          <span className={styles.issue} title="Issue ID">
            {change.issue}
          </span>
        )}
        <Link to={href} className={styles.permalink} aria-label="Link to this change" title="Link to this change">
          <i className="fa-solid fa-link" aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.changeBody}>
        <RichText body={change.body} variant="comment" />
      </div>
    </article>
  );
}
