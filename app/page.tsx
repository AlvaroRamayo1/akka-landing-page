import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Methodology } from "@/components/methodology"
import { Services } from "@/components/services"
import { Philosophy } from "@/components/philosophy"
import { Faq } from "@/components/faq"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Methodology />
        <Services />
        <Philosophy />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
