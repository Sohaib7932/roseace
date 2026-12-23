import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumbs, metadataFor, PageSchema } from "@/components/seo";
import { partners, partnerImage } from "@/content/site";

export const metadata = metadataFor(
  "/our-partners/",
  "Our Technology Partners | Roseace Pakistan",
  "Meet Roseace’s six technology partners in industrial electronics, biometrics, payment terminals, water purification, digital learning and displays.",
);

export default function Partners() {
  return (
    <div className="inner">
      <PageSchema metadata={metadata} />
      <Breadcrumbs name="Our Partners" path="/our-partners/" />
      <h1>Our Partners</h1>
      <div className="partners-grid">
        {partners.map((p) => (
          <Link href={`/${p.slug}/`} key={p.slug}>
            <div className="feature-image">
              <Image
                src={partnerImage(p)}
                fill
                sizes="(max-width: 600px) 93vw, (max-width: 1100px) 46vw, (max-width: 1720px) 31vw, 512px"
                alt={p.topic}
              />
            </div>
            <h2>
              {p.name}
              <Icon name="diagonal" />
            </h2>
            <p>{p.topic}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
