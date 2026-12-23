import { Profile, profileMetadata } from "@/components/profile";
const slug = "microbit";
export const metadata = profileMetadata(slug);

export default function PartnerPage() {
  return <Profile slug={slug} />;
}
