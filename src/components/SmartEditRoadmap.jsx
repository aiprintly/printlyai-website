import { useState } from 'react';
import { Icon } from './ui.jsx';

const PHASES = [
  { title: 'At launch', text: 'QR ordering, the print queue and manual payment records.', live: true },
  { title: 'Pilot', text: 'Smart Edit, switched on only once it’s validated.' },
  { title: 'Planned', text: 'Online gateway payments, after partner approval.' },
];

// [x, y, width] of each grey text line in the page drawings.
const MESSY = [[26, 150, 210], [44, 172, 250], [26, 190, 168], [60, 220, 240], [26, 238, 286], [26, 270, 132], [78, 290, 214], [40, 322, 262], [26, 338, 190], [26, 372, 268]];
const TIDY = [[40, 158, 260], [40, 180, 260], [40, 202, 260], [40, 224, 170], [40, 268, 260], [40, 290, 260], [40, 312, 260], [40, 334, 210]];

const TextLines = ({ lines }) =>
  lines.map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="7" rx="3.5" fill="var(--black)" opacity=".28" />);

// Illustrations. Swap for the approved before/after examples when Shreyas delivers them.
function BeforePage() {
  return (
    <svg className="paper" aria-hidden="true" viewBox="0 0 340 440">
      <rect width="340" height="440" fill="var(--white)" />
      <text x="26" y="78" fontFamily="Georgia, serif" fontSize="25" fontStyle="italic" fill="var(--black)">PROJECT</text>
      <text x="92" y="112" fontFamily="Courier New, monospace" fontSize="31" fontWeight="700" fill="var(--black)">REPORT</text>
      <TextLines lines={MESSY} />
    </svg>
  );
}

function AfterPage() {
  return (
    <svg className="paper" aria-hidden="true" viewBox="0 0 340 440">
      <rect width="340" height="440" fill="var(--white)" />
      <rect x="40" y="34" width="260" height="3" fill="var(--yellow)" />
      <text x="170" y="98" textAnchor="middle" fontFamily="var(--display)" fontSize="28" fontWeight="800" fill="var(--black)">PROJECT REPORT</text>
      <rect x="130" y="116" width="80" height="6" rx="3" fill="var(--yellow)" />
      <TextLines lines={TIDY} />
      <rect x="40" y="388" width="260" height="3" fill="var(--yellow)" />
      <text x="170" y="414" textAnchor="middle" fontSize="14" fill="var(--black)">Page 1</text>
    </svg>
  );
}

export default function SmartEditRoadmap() {
  const [split, setSplit] = useState(50);

  return (
    <section className="section section-yellow" id="smart-edit">
      <div className="wrap">
        <div className="smart">
          <div>
            <span className="soon">Coming soon</span>
            <h2>Smart Edit tidies up college reports</h2>
            <p className="lead smart-lead">
              You’ll be able to request supported formatting using college-specific profiles, including cover-page font,
              headers, footers and page numbering. You preview the changes before accepting them.
            </p>
            <p className="smart-note">It will start as a pilot, for selected templates and file types.</p>
          </div>
          <div className="slider">
            <div className="slider-frame" style={{ '--split': `${split}%` }}>
              <BeforePage />
              <div className="slider-after"><AfterPage /></div>
              <div className="slider-handle" aria-hidden="true"><span><Icon name="compare" size={24} weight={2.4} /></span></div>
              <input
                type="range"
                min="0"
                max="100"
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Slide to compare the report before and after formatting"
              />
            </div>
            <p className="slider-labels"><b>After</b><span>Drag to compare</span><b>Before</b></p>
          </div>
        </div>
        <ol className="phases">
          {PHASES.map((phase) => (
            <li key={phase.title} className={phase.live ? 'live' : ''}>
              <h3>{phase.title}</h3>
              <p>{phase.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
