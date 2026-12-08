import { brand } from "@/content/site";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="wrap footer-grid">
        <div>
          <Wordmark />
          <p>Perth Swell.</p>
        </div>
        <div>
          <p>
            <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
          </p>
          <p>
            <a href="/#partner">Partner with us</a>
          </p>
        </div>
        <div>
          <p>Photos: FIBA. Footage courtesy of FIBA.</p>
          <p className="mono">© {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
