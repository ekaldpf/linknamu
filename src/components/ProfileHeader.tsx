import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex size-48 md:size-36 items-center justify-center overflow-hidden rounded-full bg-avatar text-7xl font-bold md:text-6xl">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            loading="eager"
            sizes="(min-width: 768px) 144px, 192px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true">{Array.from(profile.name)[0]}</span>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-1 break-keep">{profile.bio}</p>
    </header>
  );
}
