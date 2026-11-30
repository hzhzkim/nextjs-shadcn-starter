import { Cta } from "@/components/sections/marketing/cta"
import { Faq } from "@/components/sections/marketing/faq"
import { Features } from "@/components/sections/marketing/features"
import { Hero } from "@/components/sections/marketing/hero"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Faq />
      <Cta />
    </>
  )
}
