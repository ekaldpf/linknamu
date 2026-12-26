import { FloatingDots } from "@/components/FloatingDots";
import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md px-8 py-16 md:flex md:min-h-dvh md:max-w-lg md:flex-col md:justify-center">
      <FloatingDots />
      <ProfileHeader profile={profile} />
      <ul className="mt-10 flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
