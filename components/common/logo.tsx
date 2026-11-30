import Link from "next/link"
import { Rocket } from "lucide-react"
import { cn } from "@/lib/utils"

import { siteConfig } from "@/config/site"

export function Logo({
  className,
  nameClassName,
  href = "/",
}: {
  className?: string
  /** 사이트명 텍스트에 적용할 className (예: 사이드바 접힘 시 숨김) */
  nameClassName?: string
  href?: string
}) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 font-semibold", className)}
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Rocket className="size-4" />
      </span>
      <span className={cn("truncate", nameClassName)}>{siteConfig.name}</span>
    </Link>
  )
}
