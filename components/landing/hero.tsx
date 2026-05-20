"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Play, Shield, Zap, Globe, TrendingUp, Users, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRef } from "react"

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background - subtle gradient, never pure white */}
      <div className="absolute inset-0 bg-[#F8FAFC]" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37, 99, 235, 0.08), transparent)'
        }}
      />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern" />
      
      {/* Noise Texture - z-index below content */}
      <div className="absolute inset-0 bg-noise pointer-events-none" style={{ zIndex: 1 }} />
      
      {/* Large Gradient Orb - z-index below content */}
      <motion.div
        style={{ y, opacity }}
        className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 1.5 }}
      >
        <div className="w-full h-full bg-gradient-to-br from-[#2563EB]/30 via-[#2563EB]/10 to-transparent rounded-full blur-3xl" />
      </motion.div>
      
      {/* Secondary Gradient Orb */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#10B981]/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative" style={{ zIndex: 10 }}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content - Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[rgba(15,23,42,0.08)] shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span className="text-sm font-medium text-[#0F172A]">Especialistas em GovTech</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0F172A] leading-[1.1] tracking-tight text-balance">
              Transformamos processos em{" "}
              <span className="text-gradient">sistemas inteligentes.</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-[#475569] max-w-xl mx-auto lg:mx-0 leading-relaxed text-pretty">
              Desenvolvemos soluções de software para o setor público e empresas que buscam eficiência, transparência e escalabilidade.
            </p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: Shield, label: "LGPD Compliant" },
                { icon: Zap, label: "Alta Performance" },
                { icon: Globe, label: "Cloud Native" },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#475569]">
                  <badge.icon className="w-4 h-4 text-[#2563EB]" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-14 px-8 text-base shadow-lg shadow-[#2563EB]/25 hover:shadow-xl hover:shadow-[#2563EB]/30 transition-all duration-300 rounded-2xl"
              >
                <Link href="#contato">
                  Solicitar Demonstração
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-14 px-8 text-base bg-white border-[rgba(15,23,42,0.08)] text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#2563EB]/30 transition-all duration-300 rounded-2xl"
              >
                <Link href="#contato">
                  <Play className="mr-2 h-4 w-4" />
                  Falar com Especialista
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Dashboard Mockup - Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            {/* Container with overflow-hidden to contain all floating elements */}
            <div className="relative overflow-hidden rounded-3xl p-4 lg:p-8">
              {/* Glow Effect Behind Dashboard - contained within parent */}
              <div className="absolute inset-4 lg:inset-8 bg-gradient-to-r from-[#2563EB]/20 via-[#3B82F6]/30 to-[#10B981]/20 blur-3xl rounded-3xl" />
              
              {/* Main Dashboard */}
              <div className="relative bg-white rounded-2xl shadow-2xl border border-[rgba(15,23,42,0.08)] overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#F8FAFC] border-b border-[rgba(15,23,42,0.08)]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-white rounded-lg px-3 py-1.5 text-xs text-[#475569] text-center max-w-[200px] mx-auto border border-[rgba(15,23,42,0.08)]">
                      sistema.techgov.com.br
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 bg-white">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="h-5 w-40 bg-[#0F172A]/10 rounded-lg" />
                      <div className="h-3 w-28 bg-[#0F172A]/5 rounded mt-2" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-9 w-9 bg-[#2563EB]/10 rounded-lg" />
                      <div className="h-9 w-24 bg-[#2563EB] rounded-lg" />
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { label: "Processos", value: "1.247", trend: "+12%", positive: true },
                      { label: "Concluídos", value: "892", trend: "+8%", positive: true },
                      { label: "Em análise", value: "355", trend: "-3%", positive: false },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + i * 0.1 }}
                        className="bg-[#F8FAFC] rounded-xl p-3 border border-[rgba(15,23,42,0.08)]"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="w-7 h-7 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-[#2563EB] rounded" />
                          </div>
                          <span className={`text-xs font-medium ${stat.positive ? 'text-[#10B981]' : 'text-red-500'}`}>
                            {stat.trend}
                          </span>
                        </div>
                        <div className="text-xl font-bold text-[#0F172A]">{stat.value}</div>
                        <div className="text-xs text-[#475569]">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Chart Area */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="bg-[#F8FAFC] rounded-xl p-4 border border-[rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-4 w-32 bg-[#0F172A]/10 rounded" />
                      <div className="flex gap-2">
                        <div className="h-6 w-16 bg-white rounded border border-[rgba(15,23,42,0.08)]" />
                        <div className="h-6 w-16 bg-[#2563EB]/10 rounded" />
                      </div>
                    </div>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 1.2 + i * 0.05, duration: 0.5 }}
                          className="flex-1 bg-gradient-to-t from-[#2563EB] to-[#3B82F6] rounded-t-sm"
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Floating Stats - INSIDE the main container */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-20 right-4 bg-white rounded-xl p-3 shadow-lg border border-[rgba(15,23,42,0.08)] flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#0F172A]">+45%</div>
                    <div className="text-xs text-[#475569]">Eficiência</div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  className="absolute bottom-32 left-4 bg-white rounded-xl p-3 shadow-lg border border-[rgba(15,23,42,0.08)] flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
                    <Users className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#0F172A]">500+</div>
                    <div className="text-xs text-[#475569]">Usuários ativos</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8FAFC] to-transparent pointer-events-none" style={{ zIndex: 5 }} />
    </section>
  )
}
