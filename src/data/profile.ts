// 보여주기용 더미 데이터입니다. 실제 내용은 나중에 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
  /** 원형 프로필 사진의 지름(px) */
  imageSize: number;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "카 이",
  bio: "프로그램 개발자 / 에이전트 마스터 / 세계 최강 강태공",
  imageUrl: "/profile.jpg",
  imageSize: 150,
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
