export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="mk">
      <defs>
        <mask id="evm-m">
          <rect width="40" height="40" fill="#fff" />
          <circle cx="12.5" cy="20" r="2.6" fill="#000" />
          <path d="M27 10.5 18.8 21.8h5.6l-1.8 8.2L31 18.2h-5.8l1.8-7.7Z" fill="#000" />
        </mask>
      </defs>
      <path d="M5 20 15.5 8h17.5a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H15.5Z" fill="#22A45D" stroke="#22A45D" strokeWidth="3" strokeLinejoin="round" mask="url(#evm-m)" />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="/" aria-label="EV Mandi home">
      <LogoMark />
      <span className="wm"><b>EV</b> Mandi</span>
    </a>
  );
}
