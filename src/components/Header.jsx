import { useState } from 'react';
import { NAV } from '../config.js';
import { Button, Logo } from './ui.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top"><Logo /></a>
        {NAV.map((item) => (
          <a key={item.href} className="nav-link" href={item.href}>{item.label}</a>
        ))}
        <Button className="nav-cta" href="#demo">Book a demo</Button>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && (
        <div className="mobile-menu" id="mobile-menu">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>{item.label}</a>
          ))}
          <Button href="#demo" onClick={close}>Book a demo</Button>
        </div>
      )}
    </header>
  );
}
