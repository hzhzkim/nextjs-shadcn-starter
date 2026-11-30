import {
  Component,
  FormInput,
  LayoutTemplate,
  MoonStar,
  Bell,
  Zap,
} from "lucide-react"

import { Container } from "@/components/common/container"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    description: "Route Groups와 Cache Components 기반의 최신 구조를 사용합니다.",
  },
  {
    icon: Component,
    title: "shadcn/ui",
    description: "Base UI 기반의 접근성 좋은 컴포넌트를 바로 가져다 씁니다.",
  },
  {
    icon: LayoutTemplate,
    title: "레이아웃 템플릿",
    description: "랜딩, 인증, 사이드바 대시보드 레이아웃이 준비되어 있습니다.",
  },
  {
    icon: MoonStar,
    title: "다크 모드",
    description: "next-themes로 라이트, 다크, 시스템 테마를 전환합니다.",
  },
  {
    icon: FormInput,
    title: "폼 검증",
    description: "react-hook-form과 zod로 타입 안전한 폼을 만듭니다.",
  },
  {
    icon: Bell,
    title: "토스트 알림",
    description: "sonner로 간단하게 사용자 피드백을 보여줍니다.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-14 border-t bg-muted/30 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">주요 기능</h2>
          <p className="mt-4 text-muted-foreground">
            웹 개발에 매번 필요한 것들을 미리 갖춰두었습니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
