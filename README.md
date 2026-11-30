# Next.js Starter Kit

Next.js 16 App Router, TypeScript, TailwindCSS v4, shadcn/ui, lucide-react로 바로 개발을 시작할 수 있는 모던 웹 스타터킷입니다.

## 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run lint     # ESLint
```

## 포함된 화면

| 경로 | 설명 |
|---|---|
| `/` | 랜딩 페이지 (Hero, 기능, FAQ, CTA) |
| `/login`, `/signup` | 로그인 / 회원가입 (폼 검증 + 토스트) |
| `/dashboard` | 사이드바 대시보드 (통계 카드, 최근 주문 테이블) |
| `/dashboard/settings` | 설정 (탭, Select, Switch, 계정 삭제 확인 대화상자) |
| 그 외 | 404 (`not-found.tsx`), 오류 (`error.tsx`), 로딩 (`dashboard/loading.tsx`) |

## 디렉터리 구조

```
app/
  layout.tsx            루트 레이아웃 (폰트, Providers, 메타데이터)
  (marketing)/          헤더 + 푸터 레이아웃 그룹
  (auth)/               가운데 정렬 인증 레이아웃 그룹
  dashboard/            사이드바 앱 레이아웃
components/
  ui/                   L1 shadcn 컴포넌트 (CLI가 생성, 직접 수정 최소화)
  common/               L2 공용 조합 컴포넌트 (Logo, Container, PageHeader, ThemeToggle)
  layout/               L3 레이아웃 블록 (SiteHeader, SiteFooter, AppSidebar, AppHeader ...)
  sections/             L4 페이지 섹션 (marketing/*, dashboard/*)
  forms/                폼 (react-hook-form + zod)
  providers/            전역 Provider (테마, 툴팁, 토스트)
config/site.ts          사이트 정보와 헤더/사이드바/푸터 메뉴
lib/
  utils.ts              cn() className 병합
  format.ts             날짜/숫자 포맷 (date-fns, Intl)
  validations/          zod 스키마
hooks/                  커스텀 훅
```

**계층 규칙:** 위 계층은 아래 계층만 import합니다 (`sections → layout / common → ui`). 상호작용이 필요한 컴포넌트에만 `"use client"`를 붙입니다.

## 사용 라이브러리

| 용도 | 라이브러리 |
|---|---|
| UI 컴포넌트 | [shadcn/ui](https://ui.shadcn.com) (base-nova 스타일, Base UI 기반) |
| 아이콘 | [lucide-react](https://lucide.dev) |
| 다크 모드 | [next-themes](https://github.com/pacocoursey/next-themes) |
| 토스트 | [sonner](https://sonner.emilkowal.ski) |
| 폼 / 검증 | [react-hook-form](https://react-hook-form.com) + [zod](https://zod.dev) + `@hookform/resolvers` |
| 날짜 | [date-fns](https://date-fns.org) |
| 공용 훅 | [usehooks-ts](https://usehooks-ts.com) |
| className | `cn` (clsx + tailwind-merge 대체), `class-variance-authority` |

## 자주 하는 작업

### 사이트 이름과 메뉴 바꾸기
`config/site.ts`의 `siteConfig`, `marketingNav`, `dashboardNav`, `footerNav`를 수정하세요.

### shadcn 컴포넌트 추가하기
```bash
npx shadcn add <컴포넌트명>
```
아직 설치하지 않은 선택 컴포넌트(필요할 때 추가):
```bash
npx shadcn add popover command pagination calendar chart carousel progress hover-card input-otp drawer toggle-group
```

### 링크를 버튼처럼 보이게 하기
Base UI 기반 Button에는 `asChild`가 없습니다. 링크에는 `buttonVariants`를 쓰세요.
```tsx
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

<Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>대시보드</Link>
```
트리거 컴포넌트에 Button 스타일을 입힐 때는 `render` prop을 씁니다.
```tsx
<DropdownMenuTrigger render={<Button variant="ghost" size="icon" />}>...</DropdownMenuTrigger>
```

### 토스트 띄우기
```tsx
"use client"
import { toast } from "sonner"

toast.success("저장했습니다.")
toast.error("실패했습니다.")
```

### 테마 사용하기
```tsx
"use client"
import { useTheme } from "next-themes"

const { theme, setTheme } = useTheme() // "light" | "dark" | "system"
```
스타일은 Tailwind의 `dark:` variant를 쓰고, 색상 토큰은 `app/globals.css`의 `:root` / `.dark` 변수에서 바꿉니다.

### 폼 만들기
`lib/validations/`에 zod 스키마를 만들고, `components/forms/login-form.tsx`처럼 `useForm` + `Controller` + `Field` 조합으로 작성하세요.

## 참고
- `next.config.ts`에 `cacheComponents`가 켜져 있습니다. 레이아웃에서 `cookies()`, `headers()`, `Date.now()` 같은 동적 API를 쓰면 해당 구간이 정적 렌더링에서 빠집니다.
- 개발 모드에서 next-themes가 렌더링하는 `<script>` 때문에 React 경고가 콘솔에 나올 수 있습니다. 동작에는 영향이 없습니다.
- 인증, 데이터 저장 등 실제 연동이 필요한 위치에는 `TODO` 주석이 있습니다.
