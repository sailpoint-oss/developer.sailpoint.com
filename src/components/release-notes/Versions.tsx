import React from 'react';
import clsx from 'clsx';
import type {ReleaseVersions} from './types';
import styles from './releaseNotes.module.css';

/**
 * The software versions of a VA release as chips: "VA 2.41" and "CCG 1354".
 * With `all`, also the other components (charon 3076) and the build. The
 * search matches these versions (versionsText), and the chips show the
 * search marks.
 */
export default function Versions({
  versions,
  all = false,
  className,
}: {
  versions: ReleaseVersions | null;
  all?: boolean;
  className?: string;
}): JSX.Element | null {
  if (!versions) return null;
  return (
    <span className={clsx(styles.versions, className)}>
      <span className={styles.version} title={`SailPoint Software ${versions.build}, version ${versions.va}`}>
        VA {versions.va}
      </span>
      {versions.ccg && (
        <span className={styles.version} title="Cloud Connector Gateway version">
          CCG {versions.ccg}
        </span>
      )}
      {all &&
        versions.components.map((c) => (
          <span key={c.name} className={styles.version}>
            {c.name} {c.version}
          </span>
        ))}
      {all && <span className={styles.versionBuild}>Build {versions.build}</span>}
    </span>
  );
}
