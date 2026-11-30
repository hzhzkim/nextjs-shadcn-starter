import {
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react"

/**
 * 사이트 전역 설정
 * 메타데이터, 내비게이션 등 여러 곳에서 쓰는 값을 한 곳에서 관리합니다.
 */
export const siteConfig = {
  name: "Starter Kit",
  description:
    "Next.js 16, TailwindCSS v4, shadcn/ui로 빠르게 시작하는 모던 웹 스타터킷",
  url: "http://localhost:3000",
  links: {
    github: "https://github.com",
  },
}

export type NavItem = {
  title: string
  href: string
  icon?: LucideIcon
}

/** 마케팅(랜딩) 헤더 내비게이션 */
export const marketingNav: NavItem[] = [
  { title: "기능", href: "/#features" },
  { title: "FAQ", href: "/#faq" },
  { title: "대시보드", href: "/dashboard" },
]

/** 대시보드 사이드바 내비게이션 */
export const dashboardNav: NavItem[] = [
  { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { title: "설정", href: "/dashboard/settings", icon: Settings },
]

/** 푸터 링크 그룹 */
export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "제품",
    items: [
      { title: "기능", href: "/#features" },
      { title: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "계정",
    items: [
      { title: "로그인", href: "/login" },
      { title: "회원가입", href: "/signup" },
    ],
  },
]
