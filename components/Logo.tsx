export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const onDark = tone === "dark";
  return (
    <span className={onDark ? "wordmark wordmark-dark" : "wordmark wordmark-light"}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="27" r="12.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M21.5 22.5c3.2 4.6 6.6 6 10.5 6s7.3-1.4 10.5-6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M21.5 31.5c3.2-4.6 6.6-6 10.5-6s7.3 1.4 10.5 6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M32 15v24" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 46.5c7 3.4 10.5 3.4 14 0s7-3.4 10 0 7 3.4 14 0 7-3.4 10 0" fill="none" stroke="#1F7FB8" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M10 51.5c6 2.4 9 2.4 12 0s6-2.4 10 0 6 2.4 12 0 6-2.4 10 0" fill="none" stroke="#1F7FB8" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="wordmark-type">
        <span>PERTH</span>
        <span className="wordmark-swell">SWELL</span>
      </span>
    </span>
  );
}

export function Monogram() {
  return (
    <span className="monogram" title="PSWL">
      <span className="sr-only">PSWL monogram</span>
      <span aria-hidden="true">PSWL</span>
    </span>
  );
}
