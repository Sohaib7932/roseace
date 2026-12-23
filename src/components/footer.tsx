import Link from "next/link";
import { partners, sales, street, technical } from "@/content/site";
import { Icon } from "./icons";
import { EnquiryForm } from "./forms";

export function Address({ fax = false }: { fax?: boolean }) {
  return (
    <address>
      <p>
        {fax && <Icon name="pin" />}
        {street},<br />
        Islamabad 44000 Pakistan.
      </p>
      <div>
        {fax && <Icon name="mail" />}
        <a href={`mailto:${sales}`}>{sales}</a>
        <br />
        <a href={`mailto:${technical}`}>{technical}</a>
      </div>
      <div>
        {fax && <Icon name="phone" />}
        Telephone: <a href="tel:+92512261841">+92 51 2261841-2</a>
        {fax && (
          <>
            <br />
            Second line: <a href="tel:+92512261842">+92 51 2261842</a>
          </>
        )}
        {fax && (
          <>
            <br />
            Fax: +92 51 226 1840
          </>
        )}
      </div>
    </address>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-main">
          <div>
            <h2>Subscribe to our Newsletter</h2>
            <EnquiryForm kind="newsletter" />
          </div>
          <div>
            <h2>Useful Links</h2>
            <nav aria-label="Partner pages">
              {partners.map((p) => (
                <Link key={p.slug} href={`/${p.slug}/`}>
                  {p.name.replace("LifeSaver", "Life Saver").replace("Micro:bit", "Microbit")}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2>Reach Us</h2>
            <Address />
          </div>
        </div>
        <div className="copyright">
          <span>
            © 2026 Roseace. All Rights Reserved.{" "}
            <span>
              {" "}
              | Website designed by <a href="http://corefinity.tech">Corefinity Tech</a>
            </span>
          </span>
          <a className="round" href="#top" aria-label="Back to top">
            <Icon name="up" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
