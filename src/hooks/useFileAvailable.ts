import { useEffect, useState } from 'react';
import { isExternalUrl, isUsableUrl } from '../lib/utils';

export type FileState = 'checking' | 'available' | 'missing';

/**
 * Decides whether a resume link should be shown.
 * - Empty → missing (no link anywhere).
 * - Full URL → trusted as available.
 * - Local path ("/resume.pdf") → checked, so a missing file never becomes a broken link.
 *   (Dev servers answer unknown paths with HTML, so an HTML response counts as missing.)
 */
export function useFileAvailable(url?: string): FileState {
  const usable = isUsableUrl(url);
  const external = usable && isExternalUrl(url);

  const [state, setState] = useState<FileState>(
    !usable ? 'missing' : external ? 'available' : 'checking',
  );

  useEffect(() => {
    if (!usable) return setState('missing');
    if (external) return setState('available');

    let cancelled = false;
    fetch(url, { method: 'HEAD', cache: 'no-cache' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? '';
        if (!cancelled) setState(res.ok && !type.includes('text/html') ? 'available' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setState('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [url, usable, external]);

  return state;
}
