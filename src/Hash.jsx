import { useState, useCallback, useEffect } from 'react';

export const useHash = () => {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, ''));

  useEffect(() => {
    const handler = () => setHash(window.location.hash.replace(/^#/, ''));
    window.addEventListener('hashchange', handler);
    return () => {
      window.removeEventListener('hashchange', handler);
    };
  }, []);

  const updateHash = useCallback(
    (newHash, replace) => {
      // replaceState does not fire hashchange, so hash still holds the
      // imported value when the user reverts a setting.
      if (newHash !== window.location.hash.slice(1)) {
        if (replace) {
          window.history.replaceState(null, null, '#' + newHash);
        } else {
          window.location.hash = newHash;
        }
      }
    },
    []
  );

  return [hash, updateHash];
};