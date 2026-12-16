import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-7 py-16 sm:px-6 sm:py-24">
      <ProfileHeader profile={profile} />

      <LinkList links={links} />
    </main>
  );
}
