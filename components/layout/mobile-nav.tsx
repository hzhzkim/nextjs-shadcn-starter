"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { marketingNav } from "@/config/site"
import { Logo } from "@/components/common/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

/** 모바일(md 미만) 내비게이션: Sheet로 열리는 메뉴 */
export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="w-72">
        <SheetHeader>
          <SheetTitle render={<div />}>
            <Logo />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {marketingNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <Separator className="my-2" />
        <div className="flex flex-col gap-2 px-4">
          <Link
            href="/login"
            onClick={close}
            className={buttonVariants({ variant: "outline" })}
          >
            로그인
          </Link>
          <Link href="/signup" onClick={close} className={buttonVariants()}>
            시작하기
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  )
}
