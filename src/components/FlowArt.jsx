// Flat illustrations used on the print flow cards.

export function PdfArt() {
  return (
    <svg aria-hidden="true" width="104" height="128" viewBox="0 0 104 128">
      <path d="M12 0h56l36 36v80a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12V12A12 12 0 0 1 12 0z" fill="var(--yellow)" />
      <path d="M72 10l22 22H80a8 8 0 0 1-8-8z" fill="var(--white)" />
      <rect x="18" y="52" width="68" height="9" rx="4.5" fill="var(--white)" />
      <rect x="18" y="69" width="52" height="9" rx="4.5" fill="var(--white)" />
      <rect x="18" y="90" width="50" height="24" rx="12" fill="var(--white)" />
      <text x="43" y="107" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--black)">PDF</text>
    </svg>
  );
}

// Sample code only: it holds the text "PRINTLY SAMPLE SHOP", not a real shop link.
const QR_PATH =
  'M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM12 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM5 8h2v1h-2zM8 8h1v1h-1zM11 8h3v1h-3zM15 8h1v1h-1zM1 9h1v1h-1zM3 9h3v1h-3zM8 9h4v1h-4zM14 9h1v1h-1zM16 9h1v1h-1zM19 9h1v1h-1zM1 10h1v1h-1zM3 10h2v1h-2zM6 10h1v1h-1zM9 10h5v1h-5zM15 10h1v1h-1zM19 10h2v1h-2zM0 11h1v1h-1zM2 11h3v1h-3zM7 11h2v1h-2zM10 11h1v1h-1zM12 11h1v1h-1zM15 11h2v1h-2zM18 11h3v1h-3zM0 12h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM11 12h2v1h-2zM15 12h2v1h-2zM18 12h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM13 13h2v1h-2zM17 13h1v1h-1zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h2v1h-2zM19 14h2v1h-2zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h2v1h-2zM14 15h2v1h-2zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM18 16h2v1h-2zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h5v1h-5zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM12 18h2v1h-2zM15 18h1v1h-1zM17 18h1v1h-1zM20 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h2v1h-2zM15 19h4v1h-4zM20 19h1v1h-1zM0 20h7v1h-7zM8 20h1v1h-1zM11 20h1v1h-1zM13 20h2v1h-2zM16 20h1v1h-1z';

export function QrArt() {
  return (
    <svg role="img" aria-label="Sample shop QR code" width="152" height="152" viewBox="0 0 21 21" shapeRendering="crispEdges">
      <path d={QR_PATH} fill="var(--black)" />
    </svg>
  );
}

export function PrinterArt({ printing }) {
  return (
    <svg aria-hidden="true" width="210" height="190" viewBox="0 0 210 190">
      <rect x="50" y="6" width="110" height="60" rx="10" fill="var(--white)" stroke="var(--yellow)" strokeWidth="4" />
      <rect x="10" y="44" width="190" height="82" rx="26" fill="var(--yellow)" />
      <circle cx="172" cy="68" r="7" fill="var(--black)" />
      <rect x="36" y="88" width="138" height="14" rx="7" fill="var(--black)" />
      <svg x="0" y="95" width="210" height="95" viewBox="0 95 210 95">
        <g className={printing ? 'paper-feed' : ''}>
          <rect x="50" y="80" width="110" height="98" rx="8" fill="var(--white)" stroke="var(--yellow)" strokeWidth="4" />
          <path d="M84 142l15 15 28-30" fill="none" stroke="var(--yellow)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </svg>
  );
}
