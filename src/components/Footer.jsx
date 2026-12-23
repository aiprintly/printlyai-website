import { LINKS, SITE } from '../config.js';
import { Logo } from './ui.jsx';

const COLUMNS = [
  { title: 'Product', links: [['How it works', '#how'], ['Pricing', '#pricing']] },
  { title: 'Company', links: [['About', '#about'], ['Contact', '#demo']] },
  { title: 'Support', links: [['FAQs', '#faq'], ['Vendor login', LINKS.vendorLogin]] },
  { title: 'Policies', links: [['Privacy', LINKS.privacy], ['Terms', LINKS.terms], ['Refund and cancellation', LINKS.refund]] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-about" id="about">
          <strong className="logo"><Logo /></strong>
          <p>Modernizing day-to-day printing for students and local print shops.</p>
          <p>{SITE.businessName}<br />{SITE.supportEmail}</p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([label, href]) =>
              href ? <a key={label} href={href}>{label}</a> : <span key={label}>{label}</span>
            )}
          </div>
        ))}
      </div>
    </footer>
  );
}
