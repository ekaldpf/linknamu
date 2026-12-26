export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시합니다. */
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
  name: "홍길동",
  bio: "세계 최강 라이브러리",
  image: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
