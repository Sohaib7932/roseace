import { Profile, profileMetadata } from "@/components/profile";
const slug = "4d-systems-pty-ltd";
export const metadata = profileMetadata(slug);

export default function PartnerPage() {
  return <Profile slug={slug} />;
}
