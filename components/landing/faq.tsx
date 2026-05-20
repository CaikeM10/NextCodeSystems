"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Vocês participam de licitações?",
    answer: "Sim, participamos regularmente de processos licitatórios em todo o Brasil. Temos experiência com diferentes modalidades de licitação e podemos fornecer toda a documentação técnica e jurídica necessária para o processo.",
  },
  {
    question: "Desenvolvem sistemas sob medida?",
    answer: "Sim, desenvolvemos soluções personalizadas para necessidades específicas do seu órgão ou empresa. Nossa equipe realiza um diagnóstico detalhado para entender seus processos e criar uma solução que se adapte perfeitamente à sua realidade.",
  },
  {
    question: "Oferecem suporte?",
    answer: "Oferecemos suporte técnico contínuo via telefone, e-mail e chat, com diferentes níveis de SLA conforme o plano contratado. Também realizamos atualizações periódicas, correções de bugs e melhorias evolutivas no sistema. Para clientes, o suporte é 24/7.",
  },
  {
    question: "Qual o prazo médio de desenvolvimento?",
    answer: "O prazo varia de acordo com a complexidade do projeto. Projetos simples podem levar de 2 a 3 meses, enquanto sistemas mais complexos podem levar de 6 a 12 meses. Durante o diagnóstico inicial, apresentamos um cronograma detalhado com todas as etapas e marcos de entrega.",
  },
  {
    question: "Como funciona a implantação?",
    answer: "Realizamos a implantação de forma gradual e segura, com treinamento completo da equipe, migração de dados existentes e acompanhamento pós-implantação. Garantimos que todos os usuários estejam capacitados e o sistema funcionando plenamente antes de encerrar a fase de implantação.",
  },
  {
    question: "Os sistemas são adequados à LGPD?",
    answer: "Absolutamente. Todos os nossos sistemas são desenvolvidos com privacy by design, incluindo controles de acesso, criptografia de dados sensíveis, logs de auditoria e ferramentas para atendimento aos direitos dos titulares de dados.",
  },
  {
    question: "É possível integrar com sistemas existentes?",
    answer: "Sim, desenvolvemos APIs e integrações com diversos sistemas de mercado, ERPs, sistemas contábeis, bancos de dados legados e outros softwares que sua organização já utiliza. Realizamos um levantamento detalhado das integrações necessárias na fase de diagnóstico.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32 scroll-mt-20 overflow-hidden">
      {/* Background - White */}
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent" />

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
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
            Perguntas frequentes
          </h2>
          <p className="mt-6 text-[#475569] text-lg max-w-2xl mx-auto text-pretty">
            Tire suas dúvidas sobre nossos serviços e soluções.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02),0_4px_8px_rgba(0,0,0,0.04),0_16px_32px_rgba(0,0,0,0.06)] border border-[rgba(15,23,42,0.08)] rounded-2xl px-6 data-[state=open]:border-[#2563EB]/30 data-[state=open]:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_8px_16px_rgba(0,0,0,0.04),0_24px_48px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-[#0F172A] hover:text-[#2563EB] hover:no-underline py-6 text-base font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#475569] leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
