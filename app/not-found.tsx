import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section" id="top">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1 className="display">That page is off the court.</h1>
          <p>
            <a className="btn btn-navy" href="/">
              Back to PERTH SWELL
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
