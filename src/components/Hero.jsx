import { Button, Tick } from './ui.jsx';

const LINES = ['Smarter printing.', 'Simpler print shops.'];
const POINTS = ['QR-based ordering', 'Shop-controlled approval', 'Configurable print options'];

// Sample data only. Never show real customer orders here.
const QUEUE = [
  { id: 104, status: 'Pending review', chip: 'chip-outline' },
  { id: 103, status: 'Approved', chip: 'chip-yellow' },
  { id: 102, status: 'Ready for pickup', chip: 'chip-black' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          {LINES.map((line, i) => (
            <span key={line} className="print-line" style={{ '--delay': `${0.15 + i * 0.45}s` }}>
              <span className="print-text">{line}</span>
              <span className="print-bar" aria-hidden="true" />{' '}
            </span>
          ))}
        </h1>
        <div className="hero-grid">
          <div>
            <p className="hero-lead">
              Let students submit documents through a shop QR code. Manage print instructions, review orders and keep
              your queue organized in one place.
            </p>
            <div className="hero-actions">
              <Button href="#demo">Book a demo</Button>
              <Button href="#how" variant="outline">See how it works</Button>
            </div>
            <ul className="hero-points">
              {POINTS.map((point) => (
                <li key={point}><Tick />{point}</li>
              ))}
            </ul>
          </div>
          <figure className="queue">
            <div className="queue-panel">
              <div className="queue-head">
                <strong>Today’s queue</strong>
                <span>Sample data</span>
              </div>
              <ul>
                {QUEUE.map((order) => (
                  <li key={order.id}>
                    <span className="queue-id">Order #{order.id}</span>
                    <span className={`chip ${order.chip}`}>{order.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
