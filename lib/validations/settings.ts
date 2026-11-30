import { z } from "zod"

export const settingsSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다."),
  email: z.email("올바른 이메일 주소를 입력해주세요."),
  language: z.enum(["ko", "en", "ja"]),
  bio: z.string().max(160, "소개는 160자 이하로 입력해주세요."),
  emailNotifications: z.boolean(),
  marketingEmails: z.boolean(),
})

export type SettingsValues = z.infer<typeof settingsSchema>
