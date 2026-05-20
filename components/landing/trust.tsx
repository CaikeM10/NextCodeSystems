"use client"

import { motion } from "framer-motion"
import CountUp from "react-countup"
import { useInView } from "react-intersection-observer"

const stats = [
  { value: 150, label: "Clientes atendidos", suffix: "+" },
  { value: 10, label: "Anos de experiência", suffix: "+" },
  { value: 99.9, label: "Uptime garantido", suffix: "%", decimals: 1 },
  { value: 24, label: "Suporte técnico", suffix: "/7" },
]

const technologies = [
  { name: "AWS", abbr: "AWS" },
  { name: "PostgreSQL", abbr: "PG" },
  { name: "React", abbr: "Re" },
  { name: "Next.js", abbr: "Nx" },
  { name: "TypeScript", abbr: "TS" },
  { name: "Docker", abbr: "Dk" },
]

export function Trust() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#EEF4FF]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      
      {/* Subtle radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(15,23,42,0.08)] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(15,23,42,0.08)] to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Stats Grid with CountUp */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-[#0F172A] mb-2">
                {inView && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                    className="text-[#2563EB]"
                  />
                )}
              </div>
              <div className="text-[#475569] text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(15,23,42,0.08)] to-transparent mb-16" />

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-sm text-[#475569] mb-8 uppercase tracking-wider font-medium">
            Tecnologias que utilizamos
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-[rgba(15,23,42,0.08)] hover:border-[#2563EB]/30 hover:shadow-sm transition-all duration-300 group"
              >
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] font-bold text-xs">
                  {tech.abbr}
                </span>
                <span className="font-medium text-sm text-[#475569] group-hover:text-[#0F172A] transition-colors">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10B981]/10 border border-[#10B981]/20">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-sm font-medium text-[#0F172A]">
              Atendemos órgãos públicos e empresas em todo o Brasil
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
