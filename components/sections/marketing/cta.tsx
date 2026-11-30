import Link from "next/link"

import { Container } from "@/components/common/container"
import { buttonVariants } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold tracking-tight">
            지금 바로 시작하세요
          </h2>
          <p className="max-w-xl text-primary-foreground/80">
            계정을 만들고 대시보드에서 스타터킷의 구성을 확인해보세요.
          </p>
          <Link
            href="/signup"
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            무료로 시작하기
          </Link>
        </div>
      </Container>
    </section>
  )
}
