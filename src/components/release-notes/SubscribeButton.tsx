import React from 'react';
import NotificationButton from '../community/NotificationButton';
import type {NotificationButtonProps, NotificationOption} from '../community/NotificationButton';
import {NotificationLevel} from '../community/forum';
import {RELEASE_NOTES_CATEGORY_ID} from './types';

/**
 * Subscribes the reader to new release notes. Discourse sends the
 * notification, by email and on the forum.
 *
 * Release notes do not take comments, so the menu has no "new posts and
 * comments" option. A reader who chose "watching" on the forum sees
 * "New release notes", because that is the closest option.
 */
const OPTIONS: NotificationOption[] = [
  {
    level: NotificationLevel.watchingFirstPost,
    label: 'New release notes',
    description: 'Get notified when a new release note is published.',
  },
  {
    level: NotificationLevel.regular,
    label: 'Off',
    description: 'Do not get notified about new release notes.',
  },
];

export default function SubscribeButton(
  props: Pick<NotificationButtonProps, 'appearance' | 'size' | 'align' | 'className'>,
): JSX.Element {
  return (
    <NotificationButton
      target={{type: 'category', id: RELEASE_NOTES_CATEGORY_ID}}
      label="Subscribe to release notes"
      subscribedLabel="Subscribed to release notes"
      description="New release notes"
      options={OPTIONS}
      {...props}
    />
  );
}
