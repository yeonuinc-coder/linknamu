export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 집계가 새로 시작됩니다) */
  id: string;
  title: string;
  url: string;
  description?: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 URL. 비워 두면 이름 첫 글자로 아바타를 만듭니다. */
  image?: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "그냥 사람",
  image: "/flower.png",
};

export const links: LinkItem[] = [
  { id: "matjip", title: "맛집", url: "https://blog.naver.com/jejudukgu-", icon: "🍖" },
  { id: "youtube", title: "YouTube", url: "https://youtube.com", icon: "▶️" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com", description: "개발 · 일상 기록", icon: "✍️" },
  { id: "github", title: "GitHub", url: "https://github.com", icon: "💻" },
];
