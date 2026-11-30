import type { Metadata } from "next"

import { PageHeader } from "@/components/common/page-header"
import { SettingsForm } from "@/components/forms/settings-form"
import { DeleteAccount } from "@/components/sections/dashboard/delete-account"

export const metadata: Metadata = {
  title: "설정",
}

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PageHeader title="설정" description="계정과 알림 설정을 관리합니다." />
      <SettingsForm />
      <DeleteAccount />
    </div>
  )
}
