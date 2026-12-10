import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <section className="mt-4 flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-lime-300 p-1 shadow-lg shadow-emerald-500/20">
        {profile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            className="h-32 w-32 rounded-full border-4 border-white object-cover dark:border-slate-900"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-emerald-500 to-teal-600 text-4xl font-bold text-white dark:border-slate-900"
          >
            {profile.name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">{profile.bio}</p>
    </section>
  );
}
