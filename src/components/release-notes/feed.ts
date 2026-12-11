import {createContext, useContext} from 'react';
import type {ReleaseFeed} from './types';
import {RELEASE_FEEDS} from './types';

/**
 * The release notes feed of the page. The landing page and the note page
 * set it from their `feed` module (discourse-content-plugin.ts), so that
 * ChangeItem, SubscribeButton and LoginGate know the feed.
 */
export const ReleaseFeedContext = createContext<ReleaseFeed>(RELEASE_FEEDS.saas);

export const useReleaseFeed = (): ReleaseFeed => useContext(ReleaseFeedContext);
