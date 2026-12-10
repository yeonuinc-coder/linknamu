import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ShareButton } from "@/components/ShareButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      {/* 배경 장식: 나뭇잎 느낌의 흐린 원 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl dark:bg-emerald-500/15" />
        <div className="absolute -right-20 top-40 h-64 w-64 rounded-full bg-lime-200/50 blur-3xl dark:bg-teal-500/10" />
      </div>

      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-8 pt-5 sm:max-w-lg sm:pt-10">
        <header className="flex items-center justify-between">
          <ShareButton title={`${profile.name} | 링크나무`} />
          <ThemeToggle />
        </header>

        <div className="animate-fade-up">
          <ProfileHeader profile={profile} />
        </div>

        <ul className="mt-8 flex flex-col gap-4">
          {links.map((link, index) => (
            <li
              key={link.id}
              className="animate-fade-up"
              style={{ animationDelay: `${120 + index * 70}ms` }}
            >
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-auto pt-14 text-center text-xs text-slate-400 dark:text-slate-500">
          <span aria-hidden>🌳</span> 링크나무로 만든 페이지
        </footer>
      </main>
    </div>
  );
}
