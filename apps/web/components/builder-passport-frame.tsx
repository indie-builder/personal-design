import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import {
  PASSPORT_CHAPTERS,
  PASSPORT_ENGINES,
  PASSPORT_MATS,
  PASSPORT_RUNTIME_PATH,
} from '@personal-design/builder-passport';
import styles from './builder-passport-frame.module.css';

type PassportMat = (typeof PASSPORT_MATS)[number];

const CHAPTERS: ReadonlySet<string> = new Set(PASSPORT_CHAPTERS);
const MATS: ReadonlySet<string> = new Set(PASSPORT_MATS);
const ENGINES: ReadonlySet<string> = new Set(PASSPORT_ENGINES);
const MAT_BG: Record<PassportMat, string> = {
  classic: '#4b8158',
  pine: '#314d3f',
  graphite: '#2d3236',
};

function parseMat(search: string): PassportMat {
  const mat = new URLSearchParams(search).get('mat')?.trim().toLowerCase();
  return mat && MATS.has(mat) ? (mat as PassportMat) : 'classic';
}

function sanitizeSuffix(search: string, hash: string): string {
  const input = new URLSearchParams(search);
  const next = new URLSearchParams();
  const engine = input.get('engine')?.trim().toLowerCase();
  if (engine && ENGINES.has(engine)) next.set('engine', engine);
  const mat = input.get('mat')?.trim().toLowerCase();
  if (mat && MATS.has(mat)) next.set('mat', mat);
  const query = next.toString();
  const chapter = hash.replace(/^#/, '').trim().toLowerCase();
  const validHash = chapter && CHAPTERS.has(chapter) ? `#${chapter}` : '';
  return `${query ? `?${query}` : ''}${validHash}`;
}

export function BuilderPassportFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [mat, setMat] = useState<PassportMat>('classic');

  useLayoutEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;

    const receive = (event: MessageEvent) => {
      if (
        location.pathname !== '/products/builder-passport' ||
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.type !== 'builder-passport-state'
      )
        return;
      const search = typeof event.data.search === 'string' ? event.data.search : '';
      const hash = typeof event.data.hash === 'string' ? event.data.hash : '';
      const suffix = sanitizeSuffix(search, hash);
      setMat(parseMat(search));
      const target = `${location.pathname}${suffix}`;
      if (`${location.pathname}${location.search}${location.hash}` !== target) {
        history.replaceState(null, '', target);
      }
    };

    const syncToFrame = () => {
      if (location.pathname !== '/products/builder-passport') return;
      const suffix = sanitizeSuffix(location.search, location.hash);
      setMat(parseMat(location.search));
      const targetUrl = new URL(`${PASSPORT_RUNTIME_PATH}${suffix}`, location.origin);
      const frameLocation = iframe.contentWindow?.location;
      if (
        frameLocation &&
        frameLocation.origin === location.origin &&
        frameLocation.pathname === PASSPORT_RUNTIME_PATH &&
        `${frameLocation.search}${frameLocation.hash}` === suffix
      )
        return;
      frameLocation?.replace(targetUrl.href);
    };

    addEventListener('message', receive);
    addEventListener('popstate', syncToFrame);
    addEventListener('hashchange', syncToFrame);
    syncToFrame();
    return () => {
      removeEventListener('message', receive);
      removeEventListener('popstate', syncToFrame);
      removeEventListener('hashchange', syncToFrame);
    };
  }, []);

  return (
    <main className={styles.page} style={{ '--passport-mat': MAT_BG[mat] } as CSSProperties}>
      <iframe
        ref={frame}
        src={PASSPORT_RUNTIME_PATH}
        title="陈远个人工程护照交互翻页体验"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-modals"
        allow="clipboard-write"
        className={styles.frame}
      />
    </main>
  );
}
