import { useCallback, useRef, useState } from 'react';
import { instantMotion, useVisiblePlay } from '@/lib/motion';
import styles from './builder-passport-preview.module.css';

const CY_ROWS = [
  '..12222221...2221..1..122',
  '.1222222221..2222.121.222',
  '.2222222222..1222..1..222',
  '12222112222...2221...1221',
  '22221..1221...1222...222.',
  '2222...........2221.1221.',
  '2222...........2222.222..',
  '2222............2222221..',
  '2222............222222...',
  '2222.............22221...',
  '2222.............2222....',
  '2222.............2222....',
  '2222.............2222....',
  '2222.............2222....',
  '2222.............2222....',
  '22221..1221......2222....',
  '12222112222......2222....',
  '.2222222222......2222....',
  '.1222222221......2222....',
  '..12222221.......1221....',
] as const;

function buildDotPath(level: '1' | '2', radius: number) {
  const step = 10;
  let path = '';
  for (let row = 0; row < CY_ROWS.length; row += 1) {
    const line = CY_ROWS[row]!;
    for (let col = 0; col < line.length; col += 1) {
      if (line[col] !== level) continue;
      const cx = col * step + step / 2;
      const cy = row * step + step / 2;
      path += `M${cx - radius} ${cy}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0`;
    }
  }
  return path;
}

const CY_PRIMARY_PATH = buildDotPath('2', 3.55);
const CY_SECONDARY_PATH = buildDotPath('1', 2.65);

const VISAS = [
  { className: styles.visaMint, code: 'AGNT', year: '2026' },
  { className: styles.visaRose, code: 'SEAS', year: '2024' },
  { className: styles.visaLavender, code: 'ASST', year: '2023' },
  { className: styles.visaYellow, code: 'ARCH', year: '2022' },
] as const;

const CAREER_BARS = [
  { width: '52%', color: '#2e418c' },
  { width: '74%', color: '#c54e49' },
  { width: '88%', color: '#96721a' },
  { width: '100%', color: '#24755d' },
] as const;

export function BuilderPassportPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [running, setRunning] = useState(false);
  const onPlay = useCallback((playing: boolean) => {
    setEnabled(!instantMotion());
    setRunning(playing);
  }, []);
  useVisiblePlay(ref, onPlay, 0.35);

  return (
    <div
      ref={ref}
      className={styles.surface}
      data-passport-preview
      data-motion={enabled || undefined}
      data-running={running || undefined}
      aria-hidden="true"
    >
      <div className={styles.matFrame}>
        <span className={styles.matDots}>
          <i className={styles.matDotActive} />
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={styles.stage}>
        <div className={styles.book} data-passport-part="book">
          <div className={styles.shadow} data-passport-part="shadow" />
          <div className={styles.backCover}>
            <span className={styles.tabTop} />
            <span className={styles.tabRight} />
          </div>
          <div className={styles.basePage}>
            <div className={styles.pageHead}>
              <span>04 · VISAS</span>
              <b>项目签证</b>
            </div>
            <div className={styles.visaGrid}>
              {VISAS.map((visa) => (
                <div key={visa.code} className={`${styles.visaCard} ${visa.className}`}>
                  <span>{visa.code}</span>
                  <small>{visa.year}</small>
                </div>
              ))}
            </div>
            <div className={styles.stamp} data-passport-part="stamp">
              <span>VERIFIED</span>
              <b>2026</b>
            </div>
          </div>
          <div className={styles.leafInner} data-passport-part="inner">
            <div className={styles.faceFront}>
              <div className={styles.pageHead}>
                <span>01 · IDENTITY</span>
                <b>档案</b>
              </div>
              <div className={styles.idBody}>
                <div className={styles.portrait}>
                  <i />
                  <b />
                </div>
                <div className={styles.bio}>
                  <strong>CHEN YUAN</strong>
                  <small>12 YRS · ARCHITECT</small>
                  <i />
                  <i className={styles.bioShort} />
                </div>
              </div>
              <div className={styles.mrz}>
                <span>P&lt;CHNCHEN&lt;&lt;YUAN</span>
                <span>2014&lt;&lt;&lt;&lt;2026&lt;&lt;</span>
                <div className={styles.mrzBeam} data-passport-part="beam" />
              </div>
            </div>
            <div className={styles.faceBack}>
              <div className={styles.pageHead}>
                <span>02 · 2014–2026</span>
                <b>履历</b>
              </div>
              <div className={styles.careerBars}>
                {CAREER_BARS.map((bar) => (
                  <div key={bar.width} className={styles.barRow}>
                    <span style={{ width: bar.width, backgroundColor: bar.color }} />
                  </div>
                ))}
              </div>
              <div className={styles.inkStamps}>
                <span className={styles.stampNavy}>12 YRS</span>
                <span className={styles.stampMint}>BUILDER</span>
              </div>
            </div>
          </div>
          <div className={styles.leafCover} data-passport-part="cover">
            <div className={styles.coverFront} data-passport-part="cover-front">
              <span className={styles.coverSpine} />
              <div className={styles.coverTop}>
                <span>CHEN YUAN</span>
                <span>2014-2026</span>
              </div>
              <div className={styles.coverTitle}>BUILDER PASSPORT</div>
              <svg className={styles.cyMark} viewBox="0 0 250 200" focusable="false">
                <path d={CY_SECONDARY_PATH} fill="#dce3f4" fillOpacity="0.68" />
                <path d={CY_PRIMARY_PATH} fill="#eff3ff" fillOpacity="0.96" />
              </svg>
              <div className={styles.coverFoot}>INDIE-BUILDER · 陈远</div>
              <div className={styles.coverFoil} data-passport-part="foil" />
            </div>
            <div className={styles.coverInside}>
              <div className={styles.insideSeal}>
                <span>BUILDER</span>
                <b>NO. 2014-26</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
