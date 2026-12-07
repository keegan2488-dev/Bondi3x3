import { brand } from "@/content/site";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="wrap footer-grid">
        <div>
          <Wordmark tone="dark" />
          <p>Play Bondi.</p>
        </div>
        <div>
          <p>
            <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
          </p>
          <p>
            <a href="#partner">Partner with us</a>
          </p>
        </div>
        <div>
          <p>Photos and footage courtesy of FIBA.</p>
          <p className="mono">© {new Date().getFullYear()} BONDI 3x3</p>
        </div>
      </div>
    </footer>
  );
}
