import { useEffect, useRef, useState } from 'react';
import useTilt from '../hooks/useTilt.js';
import { Button } from './ui.jsx';
import { PdfArt, PrinterArt, QrArt } from './FlowArt.jsx';

// Interactive demo of an order. Nothing is uploaded and the camera is not used.
const STEPS = ['Upload', 'Connect', 'Settings', 'Approval', 'Collect'];
const COLOURS = ['Black and white', 'Full colour'];
const PAPERS = ['A4', 'A3', 'Legal'];

// Where a card sits in 3D space, by how many steps it is from the current one.
function cardStyle(distance) {
  const away = Math.abs(distance);
  const side = Math.sign(distance);
  return {
    transform:
      distance === 0
        ? 'translate3d(0, 0, 40px)'
        : `translate3d(${side * (150 + away * 235)}px, 0, ${-110 - away * 150}px) rotateY(${-side * 32}deg)`,
    opacity: away > 2 ? 0 : 1,
    pointerEvents: away > 2 ? 'none' : 'auto',
  };
}

function FlowCard({ index, step, title, action, onAction, onSelect, children }) {
  const active = index === step;
  return (
    <article className="flow-card" style={cardStyle(index - step)}>
      <div className="flow-card-body" inert={!active}>
        <h2>{title}</h2>
        {children}
        <Button className="flow-action" onClick={onAction}>{action}</Button>
      </div>
      {!active && (
        <button
          className="flow-cover"
          type="button"
          aria-label={`Go to ${STEPS[index].toLowerCase()}`}
          tabIndex={Math.abs(index - step) > 2 ? -1 : 0}
          onClick={() => onSelect(index)}
        />
      )}
    </article>
  );
}

function Segments({ label, options, value, onChange }) {
  return (
    <div className="segments" role="group" aria-label={label}>
      <span className="flow-label">{label}</span>
      <span className="segments-track">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </span>
    </div>
  );
}

export default function PrintFlow() {
  const stage = useTilt();
  const timer = useRef(0);
  const [step, setStep] = useState(0);
  const [file, setFile] = useState('');
  const [scan, setScan] = useState('idle'); // idle, scanning or linked
  const [copies, setCopies] = useState(2);
  const [colour, setColour] = useState(COLOURS[0]);
  const [paper, setPaper] = useState(PAPERS[0]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const next = () => setStep(step + 1);

  const restart = () => {
    setStep(0);
    setFile('');
    setScan('idle');
  };

  const onScan = () => {
    if (scan === 'scanning') return;
    if (scan === 'linked') return setStep(2);
    setScan('scanning');
    timer.current = setTimeout(() => setScan('linked'), 1900);
  };

  const card = (index) => ({ index, step, onSelect: setStep });
  const summary = [['Copies', copies], ['Colour', colour], ['Paper', paper]];

  return (
    <section className="flow" id="how" aria-label="How it works" style={{ '--step': step }}>
      <div className="flow-floor" aria-hidden="true"><div /></div>

      <div className="flow-scene">
        <div className="flow-stage" ref={stage}>
          <FlowCard {...card(0)} title="Upload your PDF" action={file ? 'Continue' : 'Use a sample PDF'} onAction={next}>
            <div className="flow-panel">
              <PdfArt />
              <span className="flow-label flow-file">{file || 'No file chosen yet'}</span>
              <label className="file-picker">
                Choose a file
                <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0]?.name ?? file)} />
              </label>
            </div>
          </FlowCard>

          <FlowCard
            {...card(1)}
            title="Scan the shop’s QR"
            action={{ idle: 'Scan now', scanning: 'Scanning', linked: 'Continue' }[scan]}
            onAction={onScan}
          >
            <div className="flow-panel">
              <div className="qr">
                <QrArt />
                {scan === 'scanning' && <div className="qr-line" aria-hidden="true" />}
              </div>
              <span className="flow-label" aria-live="polite">
                {{ idle: 'You’ll find it on the shop’s counter', scanning: 'Looking for the code…', linked: 'Connected to Sample Print Shop' }[scan]}
              </span>
            </div>
          </FlowCard>

          <FlowCard {...card(2)} title="Pick your print" action="Send to the shop" onAction={next}>
            <div className="flow-settings">
              <div className="copies">
                <span className="flow-label">Copies</span>
                <span className="stepper">
                  <button type="button" aria-label="One copy less" onClick={() => setCopies(Math.max(1, copies - 1))}>−</button>
                  <span aria-live="polite">{copies}</span>
                  <button type="button" aria-label="One copy more" onClick={() => setCopies(Math.min(99, copies + 1))}>+</button>
                </span>
              </div>
              <Segments label="Colour" options={COLOURS} value={colour} onChange={setColour} />
              <Segments label="Paper size" options={PAPERS} value={paper} onChange={setPaper} />
            </div>
          </FlowCard>

          <FlowCard {...card(3)} title="The shop checks it" action="Approve, as the shop" onAction={next}>
            <div className="flow-panel flow-summary">
              <strong>{file || 'Sample document.pdf'}</strong>
              {summary.map(([key, value]) => (
                <span key={key} className="summary-row"><span>{key}</span><b>{value}</b></span>
              ))}
            </div>
          </FlowCard>

          <FlowCard {...card(4)} title="Ready to collect" action="Print something else" onAction={restart}>
            <div className="flow-panel">
              <PrinterArt printing={step === 4} />
              <span className="flow-label">Your pages are printed. Head to the shop.</span>
            </div>
          </FlowCard>
        </div>
      </div>

      <ol className="flow-track" aria-label="Order progress">
        {STEPS.map((label, i) => (
          <li key={label}>
            <button type="button" className={i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}>
              {label}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
