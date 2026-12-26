export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg") 또는 next.config.ts에 허용된 외부 이미지 URL. 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 사용할 고유 값. 한 번 정하면 바꾸지 않습니다. */
  id: string;
  title: string;
  url: string;
};

// TODO: 아래는 모두 보여주기용 더미 값입니다. 실제 내용으로 교체하세요.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자| 요즘에는 AI 개발에 관심이 많아요",
  image: "https://placehold.co/400x400/orange/white/png",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
