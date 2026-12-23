import { Profile, profileMetadata } from "@/components/profile";
const slug = "cross-match-technologies";
export const metadata = profileMetadata(slug);

export default function PartnerPage() {
  return <Profile slug={slug} />;
}
