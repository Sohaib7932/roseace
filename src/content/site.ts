export const origin = new URL(process.env.SITE_URL || "https://roseace.com.pk").origin;
export const sales = "roseace.sales@dsl.net.pk";
export const technical = "roseace.tech1@dsl.net.pk";
export const street = "#14-Y, Shahnaz Plaza, Johar Road, F-8 Markaz";

export const partners = [
  {
    slug: "icon-life-saver",
    name: "Icon LifeSaver",
    image: "water",
    topic: "Portable water purification",
    description:
      "Explore LifeSaver portable water purifiers, bottles, jerrycans and filtration systems with Roseace in Pakistan.",
  },
  {
    slug: "cross-match-technologies",
    name: "Cross Match Technologies",
    image: "biometric",
    topic: "Biometric identity solutions",
    description:
      "Explore Cross Match fingerprint, palm and iris scanners and mobile biometric identity management devices from Roseace in Pakistan.",
  },
  {
    slug: "pradotec",
    name: "Pradotec",
    image: "terminal",
    topic: "Payment and authentication",
    description:
      "See PRADOTEC mobile terminals, smart card readers and ticketing devices for secure identification and payment through Roseace.",
  },
  {
    slug: "rs-components",
    name: "RS Components",
    image: "cobalt",
    topic: "Industrial electronics",
    description:
      "Find RS Components electronics, industrial automation, test equipment and maintenance products through Roseace in Islamabad, Pakistan.",
  },
  {
    slug: "microbit",
    name: "Micro:bit",
    image: "microbit",
    topic: "Digital learning",
    description:
      "Learn about the BBC micro:bit, the Micro:bit Educational Foundation and how Roseace supports digital skills and creative learning in Pakistan.",
  },
  {
    slug: "4d-systems-pty-ltd",
    name: "4D Systems Pty Ltd",
    image: "industrial",
    topic: "Intelligent displays",
    description:
      "Explore 4D Systems intelligent display modules, OLED and LCD technology and graphics processors with Roseace in Pakistan.",
  },
] as const;

export function partnerImage(partner: (typeof partners)[number]) {
  return partner.slug === "4d-systems-pty-ltd"
    ? "/images/products/4d-display.webp"
    : `/images/${partner.image}.webp`;
}
