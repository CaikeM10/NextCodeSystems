"use client"

import { motion } from "framer-motion"
import { 
  TrendingDown, 
  FileStack, 
  ShieldCheck, 
  Eye, 
  Expand, 
  Puzzle 
} from "lucide-react"

const benefits = [
  {
    icon: TrendingDown,
    title: "Redução de custos",
    description: "Automatize processos e reduza significativamente os custos operacionais do seu órgão ou empresa.",
    stat: "40%",
    statLabel: "economia média",
  },
  {
    icon: FileStack,
    title: "Menos burocracia",
    description: "Simplifique fluxos de trabalho e elimine etapas desnecessárias com processos digitais inteligentes.",
    stat: "60%",
    statLabel: "menos papel",
  },
  {
    icon: ShieldCheck,
    title: "Segurança total",
    description: "Proteção de dados com criptografia, backups automáticos e conformidade com a LGPD.",
    stat: "256",
    statLabel: "bit encryption",
  },
  {
    icon: Eye,
    title: "Transparência ativa",
    description: "Atenda às exigências legais de transparência com dashboards e relatórios em tempo real.",
    stat: "100%",
    statLabel: "compliance LAI",
  },
  {
    icon: Expand,
    title: "Escalabilidade",
    description: "Infraestrutura em nuvem que cresce junto com a demanda do seu órgão ou empresa.",
    stat: "99.9%",
    statLabel: "uptime SLA",
  },
  {
    icon: Puzzle,
    title: "Integração total",
    description: "APIs modernas para integração com sistemas existentes e outros órgãos governamentais.",
    stat: "50+",
    statLabel: "integrações",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Benefits() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Light blue background with gradient - NOT dark */}
      <div className="absolute inset-0 bg-[#EEF4FF]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Subtle radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#2563EB]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header - fully legible */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-4">
            Benefícios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0F172A] text-balance">
            Por que escolher nossas soluções?
          </h2>
          <p className="mt-6 text-[#475569] text-lg lg:text-xl max-w-2xl mx-auto text-pretty">
            Descubra como nossas soluções podem transformar a gestão do seu órgão ou empresa.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group p-6 lg:p-8 rounded-2xl bg-white border border-[rgba(15,23,42,0.08)] hover:border-[#2563EB]/30 hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08)] transition-all duration-500"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#2563EB]/20 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed mb-4">
                    {benefit.description}
                  </p>
                  {/* Stat - fully visible */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-[#2563EB]">{benefit.stat}</span>
                    <span className="text-xs text-[#475569]">{benefit.statLabel}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
