"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import { signupSchema, type SignupValues } from "@/lib/validations/auth"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

const fields: {
  name: keyof SignupValues
  label: string
  type: string
  autoComplete: string
  placeholder?: string
}[] = [
  { name: "name", label: "이름", type: "text", autoComplete: "name", placeholder: "홍길동" },
  { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "비밀번호 확인", type: "password", autoComplete: "new-password" },
]

export function SignupForm() {
  const router = useRouter()
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  })

  async function onSubmit(values: SignupValues) {
    // TODO: 실제 회원가입 로직을 연결하세요.
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success(`${values.name}님, 가입을 환영합니다!`)
    router.push("/dashboard")
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">회원가입</CardTitle>
        <CardDescription>몇 가지 정보만 입력하면 바로 시작할 수 있습니다.</CardDescription>
      </CardHeader>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <CardContent>
          <FieldGroup>
            {fields.map((item) => (
              <Controller
                key={item.name}
                name={item.name}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>
                    <Input
                      {...field}
                      id={item.name}
                      type={item.type}
                      autoComplete={item.autoComplete}
                      placeholder={item.placeholder}
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            ))}
          </FieldGroup>
        </CardContent>
        <CardFooter className="mt-6 flex-col gap-4">
          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting && <Spinner />}
            가입하기
          </Button>
          <p className="text-sm text-muted-foreground">
            이미 계정이 있으신가요?{" "}
            <Link href="/login" className="text-foreground underline underline-offset-4">
              로그인
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
