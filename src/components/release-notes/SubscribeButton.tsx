import React from 'react';
import NotificationButton from '../community/NotificationButton';
import type {NotificationButtonProps, NotificationOption} from '../community/NotificationButton';
import {NotificationLevel} from '../community/forum';
import {useReleaseFeed} from './feed';

/**
 * Subscribes the reader to new release notes of the feed of the page (the
 * forum category of the feed). Discourse sends the notification, by email
 * and on the forum.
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
  const feed = useReleaseFeed();
  return (
    <NotificationButton
      target={{type: 'category', id: feed.categoryId}}
      label={`Subscribe to ${feed.name}`}
      subscribedLabel={`Subscribed to ${feed.name}`}
      description="New release notes"
      options={OPTIONS}
      {...props}
    />
  );
}
