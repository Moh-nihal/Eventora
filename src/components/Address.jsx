import { site } from '../data/site.js';

/** The office address, one line per row. `children` adds rows underneath. */
export default function Address({ className, children }) {
  return (
    <address className={`address${className ? ` ${className}` : ''}`}>
      {site.address.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
      {children}
    </address>
  );
}
