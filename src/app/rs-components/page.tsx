import { Profile, profileMetadata } from "@/components/profile";
const slug = "rs-components";
export const metadata = profileMetadata(slug);

export default function PartnerPage() {
  return <Profile slug={slug} />;
}
