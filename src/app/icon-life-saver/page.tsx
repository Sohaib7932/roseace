import { Profile, profileMetadata } from "@/components/profile";
const slug = "icon-life-saver";
export const metadata = profileMetadata(slug);

export default function PartnerPage() {
  return <Profile slug={slug} />;
}
