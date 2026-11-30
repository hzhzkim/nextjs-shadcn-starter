import { Container } from "@/components/common/container"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "새 shadcn 컴포넌트는 어떻게 추가하나요?",
    answer:
      "npx shadcn add <컴포넌트명> 을 실행하면 components/ui 에 파일이 생성됩니다.",
  },
  {
    question: "사이트 이름과 메뉴는 어디서 바꾸나요?",
    answer:
      "config/site.ts 에서 사이트 정보와 헤더, 사이드바, 푸터 메뉴를 한 번에 관리합니다.",
  },
  {
    question: "다크 모드는 어떻게 동작하나요?",
    answer:
      "next-themes가 <html> 에 dark 클래스를 붙이고, globals.css 의 .dark 변수가 적용됩니다.",
  },
  {
    question: "인증은 포함되어 있나요?",
    answer:
      "로그인/회원가입 UI와 폼 검증까지 포함되어 있습니다. 실제 인증은 TODO 주석 위치에 원하는 서비스를 연결하세요.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-14 py-20">
      <Container className="max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
          자주 묻는 질문
        </h2>
        <Accordion>
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}
