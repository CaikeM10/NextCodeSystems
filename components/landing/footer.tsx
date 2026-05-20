import Link from "next/link"
import { Linkedin, Instagram, Youtube, Twitter, Github } from "lucide-react"

const footerLinks = {
  solutions: [
    { label: "Protocolo Eletrônico", href: "#solucoes" },
    { label: "Licitações e Contratos", href: "#solucoes" },
    { label: "Portal da Transparência", href: "#solucoes" },
    { label: "Ouvidoria", href: "#solucoes" },
    { label: "Sistemas Sob Medida", href: "#solucoes" },
  ],
  segments: [
    { label: "Prefeituras", href: "#segmentos" },
    { label: "Câmaras Municipais", href: "#segmentos" },
    { label: "Autarquias", href: "#segmentos" },
    { label: "Empresas", href: "#segmentos" },
  ],
  company: [
    { label: "Sobre Nós", href: "#" },
    { label: "Carreiras", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contato", href: "#contato" },
  ],
  legal: [
    { label: "Política de Privacidade", href: "#" },
    { label: "Termos de Uso", href: "#" },
    { label: "LGPD", href: "#" },
  ],
}

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
]

export function Footer() {
  return (
    <footer className="relative bg-[#0F172A] text-white overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-30" />
      
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center shadow-lg shadow-[#2563EB]/25">
                <span className="text-white font-bold text-xl">TG</span>
              </div>
              <div>
                <span className="font-bold text-xl block">TechGov</span>
                <span className="text-xs text-white/50">Solutions</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Transformamos processos em sistemas inteligentes. Soluções de software para o setor público e empresas que buscam eficiência e inovação.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-all duration-300 group"
                >
                  <social.icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-white mb-5">Soluções</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-[#3B82F6] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Segments */}
          <div>
            <h4 className="font-semibold text-white mb-5">Segmentos</h4>
            <ul className="space-y-3">
              {footerLinks.segments.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-[#3B82F6] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-5">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-[#3B82F6] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-5">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-[#3B82F6] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} TechGov Solutions. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm text-white/40">
            <span>CNPJ: 00.000.000/0001-00</span>
            <span className="hidden md:inline">|</span>
            <span>contato@techgov.com.br</span>
            <span className="hidden md:inline">|</span>
            <span>(11) 99999-9999</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
