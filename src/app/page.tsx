import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ShareButton } from "@/components/ShareButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      {/* 배경 장식: 글래스 카드 뒤로 은은하게 비치는 흐린 빛 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-pink-300/40 blur-3xl dark:bg-pink-500/15" />
        <div className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl dark:bg-violet-500/15" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl dark:bg-fuchsia-500/10" />
      </div>

      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 pb-10 pt-6 sm:max-w-lg sm:px-8 sm:pt-12">
        <header className="flex items-center justify-between">
          <ShareButton title={`${profile.name} | 링크나무`} />
          <ThemeToggle />
        </header>

        <div className="animate-fade-up">
          <ProfileHeader profile={profile} />
        </div>

        <ul className="mt-10 flex flex-col gap-4">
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

        <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-slate-500/80 dark:text-slate-400/70">
          <span aria-hidden>🌳</span> 링크나무로 만든 페이지
        </footer>
      </main>
    </div>
  );
}
