import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/common/container"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="py-20 sm:py-32">
      <Container className="flex flex-col items-center text-center">
        <Badge variant="secondary" className="mb-6">
          Next.js 16 · TailwindCSS v4 · shadcn/ui
        </Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          아이디어를 가장 빠르게
          <br />
          웹으로 만드는 방법
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
          레이아웃, 다크 모드, 폼 검증, 토스트까지 이미 준비되어 있습니다.
          설정은 건너뛰고 바로 기능 개발을 시작하세요.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            대시보드 보기
            <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="/#features"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            기능 살펴보기
          </Link>
        </div>
      </Container>
    </section>
  )
}
