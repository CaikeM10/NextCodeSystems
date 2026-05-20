"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Dark Background with high contrast - NOT gradient that hides text */}
      <div className="absolute inset-0 bg-[#0F172A]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-20" />
      
      {/* Subtle Gradient Orbs - behind content, not covering text */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#3B82F6]" />
            <span className="text-sm font-medium text-white">Transformação digital ao seu alcance</span>
          </motion.div>

          {/* Headline - FULLY VISIBLE with high contrast */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight text-balance">
            Pronto para modernizar a gestão do seu órgão ou empresa?
          </h2>
          <p className="mt-6 text-white/80 text-lg lg:text-xl max-w-2xl mx-auto text-pretty">
            Agende uma reunião com nossos especialistas e descubra como podemos transformar seus processos em sistemas inteligentes.
          </p>
          
          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-white text-[#0F172A] hover:bg-white/90 h-14 px-10 text-base font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 rounded-2xl"
            >
              <Link href="#contato">
                Agendar Demonstração
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-10 text-base font-semibold border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 bg-transparent rounded-2xl"
            >
              <Link href="https://wa.me/5511999999999" target="_blank">
                Falar pelo WhatsApp
              </Link>
            </Button>
          </motion.div>

          {/* Trust indicators - FULLY VISIBLE */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm"
          >
            <span className="flex items-center gap-2 text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Sem compromisso
            </span>
            <span className="flex items-center gap-2 text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Resposta em 24h
            </span>
            <span className="flex items-center gap-2 text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Atendimento especializado
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
