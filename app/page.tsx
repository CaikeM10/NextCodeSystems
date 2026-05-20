import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Trust } from "@/components/landing/trust"
import { Solutions } from "@/components/landing/solutions"
import { Metrics } from "@/components/landing/metrics"
import { Benefits } from "@/components/landing/benefits"
import { Process } from "@/components/landing/process"
import { Segments } from "@/components/landing/segments"
import { WhyChooseUs } from "@/components/landing/why-choose-us"
import { FAQ } from "@/components/landing/faq"
import { Contact } from "@/components/landing/contact"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Solutions />
        <Metrics />
        <Benefits />
        <Process />
        <Segments />
        <WhyChooseUs />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
