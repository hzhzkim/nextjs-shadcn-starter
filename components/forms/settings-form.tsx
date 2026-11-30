"use client"

import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import { settingsSchema, type SettingsValues } from "@/lib/validations/settings"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const languages = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
  { value: "ja", label: "日本語" },
]

const notificationFields = [
  {
    name: "emailNotifications",
    label: "이메일 알림",
    description: "주문, 결제 등 중요한 활동을 이메일로 받습니다.",
  },
  {
    name: "marketingEmails",
    label: "마케팅 이메일",
    description: "새 기능과 이벤트 소식을 받습니다.",
  },
] as const

export function SettingsForm() {
  // TODO: 서버에서 불러온 사용자 설정으로 바꾸세요.
  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: "홍길동",
      email: "user@example.com",
      language: "ko",
      bio: "",
      emailNotifications: true,
      marketingEmails: false,
    },
  })

  async function onSubmit(values: SettingsValues) {
    // TODO: Server Action 또는 API로 저장하세요.
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.log(values)
    toast.success("설정을 저장했습니다.")
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">프로필</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>프로필</CardTitle>
              <CardDescription>다른 사용자에게 보이는 정보입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="name">이름</FieldLabel>
                      <Input {...field} id="name" aria-invalid={fieldState.invalid} />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="settings-email">이메일</FieldLabel>
                      <Input
                        {...field}
                        id="settings-email"
                        type="email"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
                <Controller
                  name="language"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>언어</FieldLabel>
                      <Select
                        items={languages}
                        value={field.value}
                        onValueChange={(value) =>
                          field.onChange(value as SettingsValues["language"])
                        }
                      >
                        <SelectTrigger className="w-full sm:w-48" aria-invalid={fieldState.invalid}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((lang) => (
                            <SelectItem key={lang.value} value={lang.value}>
                              {lang.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
                <Controller
                  name="bio"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="bio">소개</FieldLabel>
                      <Textarea
                        {...field}
                        id="bio"
                        placeholder="자신을 짧게 소개해주세요."
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldDescription>{field.value.length}/160자</FieldDescription>
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
              </FieldGroup>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>알림</CardTitle>
              <CardDescription>받을 알림을 선택하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                {notificationFields.map((item) => (
                  <Controller
                    key={item.name}
                    name={item.name}
                    control={form.control}
                    render={({ field }) => (
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>
                          <FieldDescription>{item.description}</FieldDescription>
                        </FieldContent>
                        <Switch
                          id={item.name}
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </Field>
                    )}
                  />
                ))}
              </FieldGroup>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Spinner />}
          저장
        </Button>
      </div>
    </form>
  )
}
