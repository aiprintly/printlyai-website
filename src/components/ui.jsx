// Small shared pieces: Button, Icon, TickList and Logo.

export const ICONS = {
  tick: 'M5 12.5l4.6 4.6L19 7.5',
  compare: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
};

export function Icon({ name, size = 26, weight = 2.2 }) {
  return (
    <svg className="icon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" strokeWidth={weight}>
      <path d={ICONS[name]} />
    </svg>
  );
}

// variant: "yellow" (default), "outline" or "white". Renders a link when href is given.
export function Button({ variant = 'yellow', className = '', href, type = 'button', ...rest }) {
  const cls = `btn btn-${variant} ${className}`.trim();
  return href ? <a className={cls} href={href} {...rest} /> : <button className={cls} type={type} {...rest} />;
}

export function Tick({ white = false }) {
  return (
    <span className={white ? 'tick tick-white' : 'tick'} aria-hidden="true">
      <Icon name="tick" size={16} weight={3} />
    </span>
  );
}

export function TickList({ items, white }) {
  return (
    <ul className="tick-list">
      {items.map((item) => (
        <li key={item}>
          <Tick white={white} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Logo() {
  return (
    <>
      Printly<span className="logo-ai">AI</span>
    </>
  );
}
