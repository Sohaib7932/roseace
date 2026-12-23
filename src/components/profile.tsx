import Image from "next/image";
import { Breadcrumbs, metadataFor, PageSchema } from "@/components/seo";
import { Gallery } from "@/components/gallery";
import { Icon } from "@/components/icons";
import { partners, partnerImage } from "@/content/site";
import profiles from "@/content/partners.json";

type Slug = keyof typeof profiles;

export function profileMetadata(slug: Slug) {
  const p = partners.find((p) => p.slug === slug)!;
  return metadataFor(
    `/${p.slug}/`,
    `${p.name} – ${p.topic} | Roseace`,
    p.description,
    partnerImage(p),
  );
}

const photoLabels = {
  "icon-life-saver": [
    "LifeSaver Liberty",
    "Water bottle purifier",
    "Jerrycan",
    "Cube",
    "Purification cartridge installed in a tank",
    "Portable yellow jerrycans",
    "Community water purification system",
  ],
  "cross-match-technologies": ["Fingerprint scanning", "Biometric identification"],
  pradotec: ["Terminals and readers"],
  "rs-components": [
    "Manufacturers",
    "Nationwide delivery",
    "Focus on electronics",
    "Focus on automation",
    "Toolbox",
  ],
  microbit: ["Students", "BBC micro:bit boards", "Create, learn and code"],
  "4d-systems-pty-ltd": ["Workshop4 software", "Graphics modules", "Display products"],
};

export function Profile({ slug }: { slug: Slug }) {
  const p = partners.find((p) => p.slug === slug)!;
  const profile = profiles[p.slug];
  return (
    <article className="inner">
      <PageSchema metadata={profileMetadata(slug)} />
      <Breadcrumbs name={p.name} path={`/${p.slug}/`} partner />
      <div className="profile-title">
        <Image
          className={slug === "4d-systems-pty-ltd" ? "compact-photo" : undefined}
          src={partnerImage(p)}
          alt=""
          sizes="(max-width: 600px) 130vw, (max-width: 1720px) 92vw, 1580px"
          fill
          loading="eager"
          fetchPriority="high"
        />
        <div className="profile-copy">
          <div className="eyebrow">
            <span className="accent-line" />
            {p.topic}
          </div>
          <h1>{p.name}</h1>
          <a href={profile.url} target="_blank" rel="noopener noreferrer" className="pill light">
            Visit Website <Icon name="diagonal" size={18} />
          </a>
        </div>
      </div>
      <div className="profile">
        <div className="prose">
          {profile.blocks.map((block) => (
            <div key={block.heading}>
              {block.heading && <h2>{block.heading}</h2>}
              {block.paragraphs.map((text) =>
                Array.isArray(text) ? (
                  <ul key={text[0]}>
                    {text.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={text}>{text}</p>
                ),
              )}
            </div>
          ))}
        </div>
        <Gallery
          partner={p.name}
          initialPhoto={slug === "icon-life-saver" || slug === "4d-systems-pty-ltd" ? 1 : 0}
          photos={profile.photos.map((src, i) => ({ src, name: photoLabels[slug][i] }))}
        />
      </div>
      {p.slug === "cross-match-technologies" && (
        <h2 className="product-heading">Cross Match Products:</h2>
      )}
      {profile.groups.length > 0 && (
        <div className="product-groups">
          {profile.groups.map((group) => {
            const Heading = p.slug === "cross-match-technologies" ? "h3" : "h2";
            return (
              <section
                key={group.title}
                className="product-group"
                style={{ flexGrow: group.products.length, flexBasis: group.products.length * 180 }}
              >
                <Heading>{group.title}</Heading>
                <div>
                  {group.products.map((product) => (
                    <figure key={product.src}>
                      <Image
                        src={product.src}
                        alt={product.name}
                        width={220}
                        height={150}
                        unoptimized
                      />
                      <figcaption>{product.name}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </article>
  );
}
