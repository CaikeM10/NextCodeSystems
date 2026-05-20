"use client"

import { motion } from "framer-motion"
import { 
  Building2, 
  Landmark, 
  Building, 
  Stethoscope, 
  Briefcase, 
  Factory,
  ArrowRight
} from "lucide-react"

const segments = [
  {
    icon: Building2,
    title: "Prefeituras",
    description: "Soluções completas para modernizar a gestão municipal e atender às exigências legais.",
    count: "80+",
  },
  {
    icon: Landmark,
    title: "Câmaras Municipais",
    description: "Sistemas para gestão legislativa, transparência e comunicação com cidadãos.",
    count: "45+",
  },
  {
    icon: Building,
    title: "Autarquias",
    description: "Ferramentas especializadas para entidades da administração indireta.",
    count: "25+",
  },
  {
    icon: Stethoscope,
    title: "Clínicas",
    description: "Gestão integrada para estabelecimentos de saúde públicos e privados.",
    count: "30+",
  },
  {
    icon: Briefcase,
    title: "Escritórios",
    description: "Automação de processos para escritórios de advocacia e contabilidade.",
    count: "50+",
  },
  {
    icon: Factory,
    title: "Empresas",
    description: "Soluções corporativas para negócios de todos os portes e segmentos.",
    count: "70+",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
}

export function Segments() {
  return (
    <section id="segmentos" className="relative py-24 lg:py-32 scroll-mt-20 overflow-hidden">
      {/* Dark Background */}
      <div className="absolute inset-0 bg-[#0F172A]" />
      <div className="absolute inset-0 bg-grid-pattern-dark" />
      
      {/* Gradient Effects - behind content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header - fully legible with no overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-[#3B82F6] font-semibold text-sm uppercase tracking-wider mb-4">
            Segmentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white text-balance">
            Atendemos diversos segmentos
          </h2>
          <p className="mt-6 text-white/70 text-lg lg:text-xl max-w-2xl mx-auto text-pretty">
            Nossas soluções são adaptadas às necessidades específicas de cada tipo de organização.
          </p>
        </motion.div>

        {/* Segments Grid - using cards/icons in grid as specified */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6"
        >
          {segments.map((segment, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group flex flex-col items-center text-center p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#3B82F6]/50 transition-all duration-500 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#2563EB]/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#2563EB]/30 transition-all duration-300">
                <segment.icon className="w-8 h-8 text-[#3B82F6]" />
              </div>
              <h3 className="font-bold text-base text-white mb-2 group-hover:text-[#3B82F6] transition-colors">
                {segment.title}
              </h3>
              <p className="text-white/50 text-xs leading-relaxed mb-4 hidden lg:block">
                {segment.description}
              </p>
              <div className="text-[#3B82F6] font-bold text-lg">
                {segment.count}
                <span className="text-white/40 text-xs ml-1">clientes</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="#contato"
            className="inline-flex items-center gap-2 text-[#3B82F6] hover:text-white transition-colors group"
          >
            <span className="font-medium">Não encontrou seu segmento? Fale conosco</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
