import { SITE } from '../config.js';
import { Button, TickList } from './ui.jsx';

const PLANS = [
  { name: 'Basic', price: SITE.basicPrice, items: ['Shop QR and guest ordering', 'Print queue and approval', 'Manual cash and UPI tracking', 'Basic order history'] },
  { name: 'Pro', price: SITE.proPrice, highlight: true, items: ['Everything in Basic', 'Eligible Smart Edit pilot access', 'More features as they’re approved'] },
];

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <h2>Plans for print shops</h2>
        <p className="lead pricing-lead">These are shop subscriptions. Students pay your shop separately for their printing.</p>
        <div className="plans">
          {PLANS.map((plan) => (
            <div key={plan.name} className={plan.highlight ? 'plan plan-highlight' : 'plan'}>
              <div>
                <h3>{plan.name}</h3>
                <p className="plan-price">{SITE.showPrices ? plan.price : SITE.priceFallback}</p>
              </div>
              <TickList items={plan.items} white={plan.highlight} />
              <Button className="push-down" variant={plan.highlight ? 'white' : 'outline'} href="#demo">Request a demo</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
