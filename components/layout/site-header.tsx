import Link from "next/link"

import { Container } from "@/components/common/container"
import { Logo } from "@/components/common/logo"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { buttonVariants } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <Container className="flex h-14 items-center gap-4">
        <MobileNav />
        <Logo />
        <MainNav />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className={buttonVariants({
              variant: "ghost",
              className: "hidden sm:inline-flex",
            })}
          >
            로그인
          </Link>
          <Link
            href="/signup"
            className={buttonVariants({ className: "hidden sm:inline-flex" })}
          >
            시작하기
          </Link>
        </div>
      </Container>
    </header>
  )
}
