import type { Metadata } from "next";
import Link from "next/link";
import { origin, partners, sales, street, technical } from "@/content/site";

export function metadataFor(
  path: string,
  title: string,
  description: string,
  image?: string,
): Metadata {
  const url = new URL(path, origin);
  const images = [
    {
      url: new URL(image ?? "/images/roseace-circuit.jpg", origin),
      ...(image ? {} : { width: 1200, height: 630 }),
      alt: image ? title : "Roseace industrial electronics and components",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: "Roseace",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

export function SiteSchema() {
  return (
    <Schema
      data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": origin + "/#organization",
            name: "Roseace",
            url: origin,
            foundingDate: "1997",
            areaServed: { "@type": "Country", name: "Pakistan" },
            logo: origin + "/images/roseace.webp",
            telephone: ["+92512261841", "+92512261842"],
            email: [sales, technical],
            address: {
              "@type": "PostalAddress",
              streetAddress: street,
              addressLocality: "Islamabad",
              postalCode: "44000",
              addressCountry: "PK",
            },
          },
          {
            "@type": "WebSite",
            "@id": origin + "/#website",
            name: "Roseace",
            url: origin,
            publisher: { "@id": origin + "/#organization" },
          },
        ],
      }}
    />
  );
}

export function PageSchema({ metadata }: { metadata: Metadata }) {
  const url = String(metadata.alternates?.canonical);
  const directory = url === origin + "/our-partners/";
  const contact = url === origin + "/contact-us/";
  return (
    <Schema
      data={{
        "@type": directory ? "CollectionPage" : contact ? "ContactPage" : "WebPage",
        "@id": url + "#webpage",
        name: metadata.title,
        description: metadata.description,
        url,
        isPartOf: { "@id": origin + "/#website" },
        publisher: { "@id": origin + "/#organization" },
        breadcrumb: url === origin + "/" ? undefined : { "@id": url + "#breadcrumb" },
        mainEntity: directory
          ? {
              "@type": "ItemList",
              itemListElement: partners.map((p, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: p.name,
                url: origin + "/" + p.slug + "/",
              })),
            }
          : contact
            ? { "@id": origin + "/#organization" }
            : undefined,
      }}
    />
  );
}

export function Breadcrumbs({
  name,
  path,
  partner,
}: {
  name: string;
  path: string;
  partner?: boolean;
}) {
  const items = [{ name: "Home", path: "/" }];
  if (partner) items.push({ name: "Our Partners", path: "/our-partners/" });
  items.push({ name, path });
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Schema
        data={{
          "@type": "BreadcrumbList",
          "@id": origin + path + "#breadcrumb",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: origin + item.path,
          })),
        }}
      />
      {items.map((item, i) =>
        i === items.length - 1 ? (
          <span key={item.path} aria-current="page">
            {item.name}
          </span>
        ) : (
          <Link key={item.path} href={item.path}>
            {item.name}
          </Link>
        ),
      )}
    </nav>
  );
}
