import { Fragment } from "react";
import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-linear-to-b from-white to-[#fbe3d1] p-1.5 shadow-[0_2px_4px_rgba(140,75,35,0.10),0_18px_40px_-10px_rgba(140,75,35,0.38)]">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={profile.imageSize}
          height={profile.imageSize}
          preload
          style={{ width: profile.imageSize, height: profile.imageSize }}
          className="rounded-full object-cover"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">
        {profile.name}
      </h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-balance break-keep text-muted">
        {/* 좁은 화면에서는 "/" 뒤에서만 줄이 바뀌도록 항목별로 묶는다 */}
        {profile.bio.split(" / ").map((part, i, parts) => (
          <Fragment key={i}>
            <span className="inline-block">
              {i < parts.length - 1 ? `${part} /` : part}
            </span>{" "}
          </Fragment>
        ))}
      </p>
    </header>
  );
}
