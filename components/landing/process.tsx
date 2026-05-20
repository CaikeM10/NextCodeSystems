"use client"

import { motion } from "framer-motion"
import { Search, FileText, Code, Rocket, HeadphonesIcon } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Diagnóstico",
    description: "Entendemos suas necessidades e mapeamos os processos atuais para identificar oportunidades de melhoria.",
  },
  {
    icon: FileText,
    title: "Planejamento",
    description: "Definimos escopo, cronograma e recursos necessários para entregar a solução ideal.",
  },
  {
    icon: Code,
    title: "Desenvolvimento",
    description: "Construímos a solução com metodologias ágeis, entregas incrementais e validação contínua.",
  },
  {
    icon: Rocket,
    title: "Implantação",
    description: "Realizamos a implantação com treinamento da equipe e migração segura de dados.",
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte",
    description: "Oferecemos suporte contínuo, atualizações e evolução do sistema conforme suas necessidades.",
  },
]

export function Process() {
  return (
    <section id="processo" className="relative py-24 lg:py-32 scroll-mt-20 overflow-hidden">
      {/* Background - White */}
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-4">
            Como Trabalhamos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0F172A] text-balance">
            Processo estruturado para resultados reais
          </h2>
          <p className="mt-6 text-[#475569] text-lg lg:text-xl max-w-2xl mx-auto text-pretty">
            Nossa metodologia garante entregas de qualidade, no prazo e alinhadas às suas expectativas.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Step Card */}
                <div className="flex flex-col items-center text-center">
                  {/* Icon Circle */}
                  <div className="relative z-10 mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_8px_rgba(0,0,0,0.04),0_16px_32px_rgba(0,0,0,0.06)] border border-[rgba(15,23,42,0.08)] flex items-center justify-center group-hover:border-[#2563EB]/30 group-hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08)] transition-all duration-300">
                      <step.icon className="w-8 h-8 text-[#2563EB]" />
                    </div>
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#2563EB] text-white text-sm font-bold flex items-center justify-center shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-lg text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Mobile/Tablet Connection Line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute left-1/2 bottom-0 w-0.5 h-8 bg-[#2563EB]/20 -translate-x-1/2 translate-y-full" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
