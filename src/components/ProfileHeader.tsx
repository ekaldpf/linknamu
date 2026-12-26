import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex size-40 items-center justify-center overflow-hidden rounded-full bg-avatar text-6xl font-bold shadow-avatar ring-4 ring-white/80 md:size-36">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            loading="eager"
            sizes="(min-width: 768px) 144px, 160px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true">{Array.from(profile.name)[0]}</span>
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full shadow-avatar-inner"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2.5 leading-relaxed break-keep text-muted">{profile.bio}</p>
    </header>
  );
}
