import { Activity, CreditCard, DollarSign, Users } from "lucide-react"

import { formatNumber } from "@/lib/format"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// TODO: 실제 데이터로 바꾸세요.
const stats = [
  { title: "총 매출", value: 45231000, unit: "원", change: "+20.1%", icon: DollarSign },
  { title: "신규 가입자", value: 2350, unit: "명", change: "+180.1%", icon: Users },
  { title: "주문 수", value: 12234, unit: "건", change: "+19%", icon: CreditCard },
  { title: "활성 사용자", value: 573, unit: "명", change: "+201", icon: Activity },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ title, value, unit, change, icon: Icon }) => (
        <Card key={title}>
          <CardHeader>
            <CardDescription>{title}</CardDescription>
            <CardAction>
              <Icon className="size-4 text-muted-foreground" />
            </CardAction>
            <CardTitle className="text-2xl tabular-nums">
              {formatNumber(value)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                {unit}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">지난달 대비 {change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
