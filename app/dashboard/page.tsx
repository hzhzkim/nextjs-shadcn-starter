import type { Metadata } from "next"
import { Info } from "lucide-react"

import { PageHeader } from "@/components/common/page-header"
import { RecentActivity } from "@/components/sections/dashboard/recent-activity"
import { StatsCards } from "@/components/sections/dashboard/stats-cards"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export const metadata: Metadata = {
  title: "대시보드",
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="대시보드"
        description="서비스의 주요 지표를 한눈에 확인하세요."
      />
      <Alert>
        <Info />
        <AlertTitle>샘플 데이터</AlertTitle>
        <AlertDescription>
          화면의 수치는 예시입니다. components/sections/dashboard 에서 실제
          데이터로 바꾸세요.
        </AlertDescription>
      </Alert>
      <StatsCards />
      <RecentActivity />
    </>
  )
}
