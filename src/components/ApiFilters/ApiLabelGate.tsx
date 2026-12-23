import React, {type ReactNode} from 'react';
import {useLabelAccess} from './labelAccess';

/**
 * Shows its children only to readers who can use the filter label, for
 * example a row of a Postman collection that has only the endpoints of one
 * label. A label is restricted when its endpoints in the spec have a
 * `user-group` in `x-sailpoint-labels`. For other labels, the children always
 * show.
 *
 * ```mdx
 * <ApiLabelGate label="SAF">
 *   <tr>...</tr>
 * </ApiLabelGate>
 * ```
 *
 * This is cosmetic: the children are still in the page files.
 */
export default function ApiLabelGate({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}): ReactNode {
  const canUseLabel = useLabelAccess();
  return canUseLabel(label) ? <>{children}</> : null;
}
