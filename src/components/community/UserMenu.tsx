import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import {logIn, logOut, refreshForumUser, useForumUser} from './forum';
import {DISCOURSE_BASE} from './types';
import styles from './userMenu.module.css';

/**
 * The reader's place in the site header. A logged-out reader gets a "Log in"
 * button. A logged-in reader gets their avatar, which opens a menu with links
 * to their forum profile and a "Log out" button.
 *
 * The forum session is the site session (see forum.ts), so this menu and the
 * comment boxes always show the same reader.
 */
export default function UserMenu(): JSX.Element {
  const user = useForumUser();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Close the menu on a click outside it or on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent | TouchEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // While the session check runs, keep the space so the header does not jump.
  if (user === undefined) {
    return <div className={clsx(styles.root, styles.placeholder)} aria-hidden="true" />;
  }

  if (user === null) {
    return (
      <div className={styles.root}>
        <button type="button" className={styles.logIn} onClick={logIn}>
          Log in
        </button>
      </div>
    );
  }

  const profile = `${DISCOURSE_BASE}/u/${encodeURIComponent(user.username)}`;
  const signOut = async () => {
    setLeaving(true);
    try {
      await logOut();
      setOpen(false);
    } catch {
      // The forum did not end the session. Show what the forum says now.
      await refreshForumUser();
    } finally {
      setLeaving(false);
    }
  };

  return (
    <div ref={root} className={clsx(styles.root, 'dropdown', 'dropdown--right', open && 'dropdown--show')}>
      <button
        ref={button}
        type="button"
        className={styles.avatarButton}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user.name}`}
        onClick={() => setOpen((current) => !current)}>
        <img className={styles.avatar} src={user.avatar} alt="" width={32} height={32} />
      </button>
      <div className={clsx('dropdown__menu', styles.menu)} role="menu">
        <div className={styles.identity}>
          <div className={styles.name}>{user.name}</div>
          <div className={styles.username}>@{user.username}</div>
        </div>
        <a className="dropdown__link" role="menuitem" href={`${profile}/summary`}>
          Profile
        </a>
        <a className="dropdown__link" role="menuitem" href={`${profile}/notifications`}>
          Notifications
        </a>
        <a className="dropdown__link" role="menuitem" href={`${profile}/preferences`}>
          Preferences
        </a>
        <hr className={styles.divider} />
        <button
          type="button"
          role="menuitem"
          className={clsx('dropdown__link', styles.logOut)}
          disabled={leaving}
          onClick={signOut}>
          {leaving ? 'Logging out…' : 'Log out'}
        </button>
      </div>
    </div>
  );
}
