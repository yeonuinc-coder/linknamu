import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <section className="mt-6 flex flex-col items-center text-center">
      {/* 반투명 흰 테두리 + 아래로 퍼지는 그림자 + 위쪽 하이라이트로 살짝 떠 있는 느낌 */}
      <div className="relative rounded-full bg-white/50 p-1.5 shadow-[0_18px_40px_-12px_rgba(124,58,237,0.35),inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-white/70 backdrop-blur dark:bg-white/10 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] dark:ring-white/15">
        {profile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-violet-500 text-4xl font-bold text-white sm:h-32 sm:w-32"
          >
            {profile.name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/80">{profile.bio}</p>
    </section>
  );
}
