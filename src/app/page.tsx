import Image from "next/image";
import { Showcase } from "@/components/showcase";
import { Icon } from "@/components/icons";
import { metadataFor, PageSchema } from "@/components/seo";
import company from "@/content/company.json";
import brands from "@/content/brands.json";
import { Clients } from "@/components/clients";
import { ReadMore } from "@/components/read-more";

export const metadata = metadataFor(
  "/",
  "Roseace | Industrial Components & Security Solutions Pakistan",
  "Roseace supplies electronic, electrical and mechanical components and identity management solutions throughout Pakistan from its Islamabad head office since 1997.",
);

const values = [
  ["Trustworthy", "We do what we say we will"],
  ["Helpful", "We work as one team"],
  ["Inspiring", "We create new possibilities"],
  ["Straightforward", "We make things clear"],
  ["Heart", "We believe in what we do"],
];
const highlights = ["3M", "Honeywell", "Intel", "Omron", "Panasonic", "TDK", "Eaton"];
const sortedBrands = [...brands].sort((a, b) => {
  const index = (name: string) =>
    highlights.includes(name) ? highlights.indexOf(name) : highlights.length;
  return index(a.name) - index(b.name);
});

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/cobalt-mobile.webp"
        media="(max-width: 600px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/cobalt.webp"
        media="(width > 600px)"
        fetchPriority="high"
      />
      <PageSchema metadata={metadata} />
      <Showcase />
      <section className="about section" id="about">
        <div className="split">
          <div className="intro">
            <h2>
              Welcome To <span>Roseace</span>
            </h2>
            <p>{company.intro}</p>
            <ReadMore>
              <p>{company.more}</p>
              <p>{company.philosophy}</p>
              <ul>
                {company.points.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </ReadMore>
          </div>
          <div className="feature-image">
            <Image
              src="/images/industrial.webp"
              alt="Industrial control cabinet with circuit breakers and electrical components"
              fill
              sizes="(max-width: 760px) 95vw, 44vw"
            />
            <div className="established">
              <strong>1997</strong>
              <span>Established in Pakistan</span>
            </div>
          </div>
        </div>
        <details className="brands">
          <summary>
            <span className="brand-list">
              {sortedBrands.slice(0, 7).map((b) => (
                <Image key={b.name} src={b.src} alt={b.name} width={134} height={46} unoptimized />
              ))}
            </span>
            <span className="brand-toggle">
              <span>View all brands</span>
              <span>Show fewer brands</span>
              <Icon name="plus" size={18} />
            </span>
          </summary>
          <div className="all-brands">
            {sortedBrands.slice(7).map((b) => (
              <Image key={b.name} src={b.src} alt={b.name} width={134} height={46} unoptimized />
            ))}
            <span>And many more…</span>
          </div>
          <Image
            className="assortment"
            src="/images/products/ra-home.webp"
            alt="Selection of electronic parts, meters, industrial switches and tools"
            width={870}
            height={425}
          />
        </details>
      </section>
      <section className="identity split section" id="who-we-are">
        <div className="feature-image">
          <Image
            src="/images/facade.webp"
            alt="Blue glass office building with copper trim in daylight"
            fill
            sizes="(max-width: 760px) 95vw, 44vw"
          />
        </div>
        <div>
          <h2>Who We Are</h2>
          {company.principles.map((item, i) => (
            <details className="principle" name="principles" key={item.title}>
              <summary>
                <span className="round">
                  <Icon name={(["vision", "strategy", "values"] as const)[i]} />
                </span>
                <h3>{item.title}</h3>
                <Icon name="plus" />
              </summary>
              {item.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {i === 2 && (
                <ul>
                  {values.map(([title, detail]) => (
                    <li key={title}>
                      <strong>{title}</strong> — {detail}
                    </li>
                  ))}
                </ul>
              )}
            </details>
          ))}
        </div>
      </section>
      <section id="clients" className="clients section">
        <h2>Our Trusted Clients</h2>
        <Clients values={values} />
      </section>
    </>
  );
}
