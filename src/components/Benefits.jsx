import { Button, TickList } from './ui.jsx';

export default function Benefits() {
  return (
    <section className="section section-flush" id="shops">
      <div className="wrap benefits">
        <div className="benefit benefit-owner">
          <div>
            <p className="benefit-for">For print shop owners</p>
            <h2>Spend less time figuring out what to print.</h2>
          </div>
          <TickList white items={['Structured details on every order', 'One queue for the whole shop', 'You approve before anything prints', 'Easier payment tracking']} />
          <Button className="push-down" variant="white" href="#demo">Book a demo</Button>
        </div>
        <div className="benefit benefit-student">
          <div>
            <p className="benefit-for">For students</p>
            <h2>Get your document print-ready before you reach the counter.</h2>
          </div>
          <TickList items={['Choose the exact settings', 'View the final quote', 'Check your order status']} />
          <p className="push-down">To start an order, scan the QR code at a participating shop.</p>
        </div>
      </div>
    </section>
  );
}
