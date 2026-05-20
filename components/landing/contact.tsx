"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Loader2, Mail, Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@techgov.com.br",
    description: "Resposta em até 24h",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "(11) 99999-9999",
    description: "Seg-Sex, 9h-18h",
  },
  {
    icon: MapPin,
    title: "Localização",
    value: "São Paulo, SP",
    description: "Brasil",
  },
  {
    icon: Clock,
    title: "Suporte",
    value: "24/7",
    description: "Para clientes",
  },
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contato" className="relative py-24 lg:py-32 scroll-mt-20 overflow-hidden">
      {/* Background - subtle blue tint */}
      <div className="absolute inset-0 bg-[#F8FAFC]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Subtle Gradient */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Content - Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-4">
              Contato
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
              Vamos conversar sobre seu projeto?
            </h2>
            <p className="mt-6 text-[#475569] text-lg leading-relaxed text-pretty">
              Preencha o formulário e nossa equipe entrará em contato para entender suas necessidades e apresentar as melhores soluções.
            </p>

            {/* Contact Info Grid - Cards with depth */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="p-5 rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_8px_rgba(0,0,0,0.04),0_16px_32px_rgba(0,0,0,0.06)] border border-[rgba(15,23,42,0.08)] hover:border-[#2563EB]/30 hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center mb-3">
                    <info.icon className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div className="text-xs text-[#475569] mb-1">{info.title}</div>
                  <div className="font-semibold text-[#0F172A]">{info.value}</div>
                  <div className="text-xs text-[#475569] mt-1">{info.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form - Right Column - Premium Redesign */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {isSubmitted ? (
              <div className="bg-white rounded-3xl shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08),0_48px_96px_rgba(0,0,0,0.08)] border border-[#10B981]/30 p-8 lg:p-10 text-center">
                <div className="w-20 h-20 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
                  Mensagem enviada!
                </h3>
                <p className="text-[#475569]">
                  Obrigado pelo contato. Nossa equipe retornará em breve.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08),0_48px_96px_rgba(0,0,0,0.08)] border border-[rgba(15,23,42,0.08)] p-6 lg:p-10 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nome" className="text-[#0F172A] font-medium">
                      Nome *
                    </Label>
                    <Input
                      id="nome"
                      name="nome"
                      placeholder="Seu nome completo"
                      required
                      className="h-12 bg-[#F8FAFC] border-[rgba(15,23,42,0.08)] focus:border-[#2563EB] focus:ring-[#2563EB]/20 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#0F172A] font-medium">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="seu@email.com"
                      required
                      className="h-12 bg-[#F8FAFC] border-[rgba(15,23,42,0.08)] focus:border-[#2563EB] focus:ring-[#2563EB]/20 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="telefone" className="text-[#0F172A] font-medium">
                      Telefone
                    </Label>
                    <Input
                      id="telefone"
                      name="telefone"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      className="h-12 bg-[#F8FAFC] border-[rgba(15,23,42,0.08)] focus:border-[#2563EB] focus:ring-[#2563EB]/20 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="empresa" className="text-[#0F172A] font-medium">
                      Empresa/Órgão *
                    </Label>
                    <Input
                      id="empresa"
                      name="empresa"
                      placeholder="Nome da empresa ou órgão"
                      required
                      className="h-12 bg-[#F8FAFC] border-[rgba(15,23,42,0.08)] focus:border-[#2563EB] focus:ring-[#2563EB]/20 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem" className="text-[#0F172A] font-medium">
                    Mensagem *
                  </Label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    placeholder="Conte-nos sobre seu projeto ou necessidade..."
                    required
                    rows={5}
                    className="resize-none bg-[#F8FAFC] border-[rgba(15,23,42,0.08)] focus:border-[#2563EB] focus:ring-[#2563EB]/20 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold shadow-lg shadow-[#2563EB]/25 hover:shadow-xl hover:shadow-[#2563EB]/30 transition-all duration-300 rounded-2xl"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>

                <p className="text-xs text-[#475569] text-center">
                  Ao enviar, você concorda com nossa{" "}
                  <a href="#" className="text-[#2563EB] hover:underline">
                    política de privacidade
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
