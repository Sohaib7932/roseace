import { Breadcrumbs, metadataFor, PageSchema } from "@/components/seo";
import { EnquiryForm } from "@/components/forms";
import { Address } from "@/components/footer";
import contact from "@/content/contact.json";

export const metadata = metadataFor(
  "/contact-us/",
  "Contact Roseace | Islamabad Sales & Technical Support",
  "Reach Roseace in F-8 Markaz, Islamabad for component selection, product specifications, orders and technical support throughout Pakistan.",
);

export default function Contact() {
  return (
    <div className="inner">
      <PageSchema metadata={metadata} />
      <Breadcrumbs name="Contact us" path="/contact-us/" />
      <h1>Contact us</h1>
      <div className="split contact">
        <div>
          <h2>Reach Us</h2>
          <p>{contact.intro}</p>
          <Address fax />
        </div>
        <div>
          <h2>Send Us Your Queries</h2>
          <EnquiryForm kind="contact" />
        </div>
      </div>
      <iframe
        title="Shahnaz Plaza, Islamabad on Google Maps"
        src={contact.map}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
