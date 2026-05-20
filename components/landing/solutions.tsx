"use client"

import { motion } from "framer-motion"
import { 
  FileText, 
  Gavel, 
  Eye, 
  MessageSquareText, 
  Settings, 
  Cloud,
  ArrowUpRight
} from "lucide-react"

const solutions = [
  {
    icon: FileText,
    title: "Protocolo Eletrônico",
    description: "Sistema completo para gestão de documentos, processos e protocolos com rastreabilidade total e assinatura digital.",
    features: ["Assinatura Digital", "Rastreabilidade", "OCR Integrado"],
  },
  {
    icon: Gavel,
    title: "Licitações e Contratos",
    description: "Gestão integrada de processos licitatórios, contratos, aditivos e fiscalização com compliance à legislação vigente.",
    features: ["Lei 14.133/2021", "Portal de Compras", "Gestão de Atas"],
  },
  {
    icon: Eye,
    title: "Portal da Transparência",
    description: "Plataforma completa para publicação de dados públicos em conformidade com a LAI e padrões de dados abertos.",
    features: ["LAI Compliant", "Dados Abertos", "BI Integrado"],
  },
  {
    icon: MessageSquareText,
    title: "Ouvidoria",
    description: "Sistema de ouvidoria com canais de atendimento integrados, gestão de manifestações e relatórios analíticos.",
    features: ["Multicanal", "SLA Automático", "Anonimato"],
  },
  {
    icon: Settings,
    title: "Sistemas Sob Medida",
    description: "Desenvolvimento de soluções personalizadas para necessidades específicas do seu órgão ou empresa.",
    features: ["API First", "Escalável", "Integrações"],
  },
  {
    icon: Cloud,
    title: "SaaS Corporativos",
    description: "Produtos prontos para uso com infraestrutura em nuvem, atualizações automáticas e suporte especializado.",
    features: ["Multi-tenant", "99.9% SLA", "Updates Auto"],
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

export function Solutions() {
  return (
    <section id="solucoes" className="relative py-24 lg:py-32 scroll-mt-20 overflow-hidden">
      {/* Background - White as specified */}
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Subtle Gradient Orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#2563EB]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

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
            Nossas Soluções
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0F172A] text-balance">
            Tecnologia que transforma a gestão
          </h2>
          <p className="mt-6 text-[#475569] text-lg lg:text-xl max-w-2xl mx-auto text-pretty">
            Conheça nossas soluções desenvolvidas para modernizar processos e aumentar a eficiência operacional.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {solutions.map((solution, index) => (
            <motion.div key={index} variants={item}>
              <div className="group h-full bg-white rounded-2xl p-6 lg:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_8px_rgba(0,0,0,0.04),0_16px_32px_rgba(0,0,0,0.06)] border border-[rgba(15,23,42,0.08)] hover:border-[#2563EB]/30 hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08),0_48px_96px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-pointer relative overflow-hidden">
                {/* Hover Gradient - behind content */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/5 via-transparent to-[#10B981]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/10 to-[#2563EB]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <solution.icon className="w-7 h-7 text-[#2563EB]" />
                  </div>

                  {/* Content */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {solution.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-[#475569] opacity-0 group-hover:opacity-100 group-hover:text-[#2563EB] transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  
                  <p className="text-[#475569] leading-relaxed mb-6">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-[#F8FAFC] text-[#475569] group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB] transition-colors duration-300"
                      >
                        {feature}
                      </span>
                    ))}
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
