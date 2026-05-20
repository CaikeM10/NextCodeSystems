"use client"

import { motion } from "framer-motion"
import { Award, Expand, Users, HeadphonesIcon, CheckCircle } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Especialização em GovTech",
    description: "Anos de experiência desenvolvendo soluções para o setor público, com profundo conhecimento da legislação e processos governamentais.",
    highlights: ["Conformidade legal", "Processos auditáveis", "Transparência ativa"],
  },
  {
    icon: Expand,
    title: "Soluções escaláveis",
    description: "Arquitetura moderna em nuvem que cresce com sua demanda, sem necessidade de grandes investimentos em infraestrutura.",
    highlights: ["Cloud-native", "Alta disponibilidade", "Performance otimizada"],
  },
  {
    icon: Users,
    title: "Atendimento consultivo",
    description: "Não apenas desenvolvemos software, mas atuamos como parceiros estratégicos na transformação digital do seu órgão.",
    highlights: ["Consultoria especializada", "Capacitação de equipes", "Melhoria contínua"],
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte contínuo",
    description: "Equipe dedicada para garantir o funcionamento perfeito dos sistemas e evolução constante das soluções.",
    highlights: ["Atendimento 24/7", "SLA garantido", "Atualizações regulares"],
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background - Light blue as specified */}
      <div className="absolute inset-0 bg-[#EEF4FF]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Subtle Gradient Orb */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#10B981]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content - Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#10B981] font-semibold text-sm uppercase tracking-wider mb-4">
              Por Que Nos Escolher
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
              Parceiros na sua transformação digital
            </h2>
            <p className="mt-6 text-[#475569] text-lg leading-relaxed text-pretty">
              Combinamos expertise técnica com profundo conhecimento do setor público para entregar soluções que realmente fazem a diferença.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: "10+", label: "Anos" },
                { value: "150+", label: "Clientes" },
                { value: "98%", label: "Satisfação" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-[#2563EB]">{stat.value}</div>
                  <div className="text-sm text-[#475569]">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Reasons Cards - Right Column */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                variants={item}
                className="group p-6 rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_8px_rgba(0,0,0,0.04),0_16px_32px_rgba(0,0,0,0.06)] border border-[rgba(15,23,42,0.08)] hover:border-[#10B981]/30 hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08)] transition-all duration-500"
              >
                <div className="flex gap-5">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#10B981]/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#10B981]/20 transition-all duration-300">
                      <reason.icon className="w-7 h-7 text-[#10B981]" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-[#0F172A] mb-2 group-hover:text-[#10B981] transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed mb-4">
                      {reason.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {reason.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full"
                        >
                          <CheckCircle className="w-3 h-3" />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
