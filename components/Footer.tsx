import { brand } from "@/content/site";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <p>Perth Swell.</p>
        </div>
        <div className="footer-contact">
          <p>
            <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
          </p>
          <p>
            <a href="/#partner">Partner with us</a>
          </p>
        </div>
        <div className="footer-meta">
          <p>Photos: FIBA. Footage courtesy of FIBA.</p>
          <p className="mono">© {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
