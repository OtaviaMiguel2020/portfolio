"use client"

import { useState, useEffect, useCallback, ReactNode } from "react"
import Image from "next/image"
import { MapPin, Contact, Mail } from "lucide-react"

interface NavigationItem {
  name: string
  href: string
}

interface SocialLink {
  name: string
  href: string
  aria: string
  icon: ReactNode
}

const navigation: NavigationItem[] = [
  { name: "Quem somos", href: "#quem-somos" },
  { name: "Serviços", href: "#servicos" },
  { name: "Marcas", href: "#marcas" },
  { name: "Contactos", href: "#contactos" },
]

const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    href: "https://facebook.com/logiqmedical",
    aria: "Visitar a nossa página do Facebook",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/logiqmedical",
    aria: "Visitar o nosso perfil do Instagram",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16.3a4.138 4.138 0 110-8.276 4.138 4.138 0 010 8.276zm2.943-9.522a1.116 1.116 0 112.232 0 1.116 1.116 0 01-2.232 0z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/logiqmedical",
    aria: "Visitar o nosso perfil do LinkedIn",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
      </svg>
    ),
  },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setMobileMenuOpen(false)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
      document.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [mobileMenuOpen, handleKeyDown])

  return (
    <header className="w-full">
      {/* BANNER ULTRA-SEMÂNTICO E ACESSÍVEL */}
      <div className="bg-[#2ECFAF] text-[#0D1B3E]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-6 px-4 py-2 sm:px-6 lg:px-8">
          
          {/*address garante semântica correta para dados de contacto de uma empresa */}
          <address className="flex flex-wrap items-center gap-x-6 gap-y-1 not-italic">
            <p className="flex items-center gap-2 text-sm font-medium text-white">
              <MapPin className="text-white shrink-0" size={16} aria-hidden="true" />
              <span>Rua 11, Ilha de Luanda</span>
            </p>

            <a 
              href="tel:+244934355567" 
              className="flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <Contact className="text-white shrink-0" size={16} aria-hidden="true" />
              <span>(+244) 934-355-567</span>
            </a>

            <a 
              href="mailto:logiqmedical@gmail.com" 
              className="flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <Mail className="text-white shrink-0" size={16} aria-hidden="true" />
              <span>logiqmedical@gmail.com</span>
            </a>
          </address>

          {/* Redes Sociais */}
          <nav aria-label="Redes sociais corporativas" className="flex items-center gap-x-4">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.aria}
                className="text-white transition-colors hover:text-white p-0.5 rounded-full focus-visible:outline focus-visible:outline-white"
              >
                {item.icon}
                {/* Texto oculto nativo obrigatório para leitores de ecrã ao abrir links externos */}
                <span className="sr-only">(abre numa nova aba)</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
      
      {/* NAVEGAÇÃO PRINCIPAL */}
      <div className="bg-white shadow-sm">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-6xl items-center justify-between p-3 lg:px-8"
        >
          {/* Logótipo */}
          <div className="flex lg:flex-1">
            <a
              href="/"
              aria-label="Logiq Medical — Ir para a página inicial"
              className="-m-1.5 p-1.5 focus-visible:outline focus-visible:outline-[#2ECFAF] rounded"
            >
              <Image
                src="/logo.png"
                width={150}
                height={50}
                alt="Logiq Medical"
                priority
                decoding="async"
                style={{ width: "auto", height: "50px" }}
              />
            </a>
          </div>

          {/* Botão Hambúrguer Mobile */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Abrir menu de navegação"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ECFAF]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>

          {/* Menu de Links Desktop — Usar listagem melhora o SEO estrutural */}
          <ul className="hidden lg:flex lg:gap-x-10">
            {navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="rounded px-1 py-0.5 text-sm font-semibold tracking-wide text-[#0D1B3E] uppercase transition-colors hover:text-[#2ECFAF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ECFAF]"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Botão de Conversão Principal */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end">
            <a
              href="#contactos"
              className="group rounded text-sm font-semibold tracking-wide text-[#0D1B3E] uppercase transition-colors hover:text-[#2ECFAF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ECFAF]"
            >
              Fale connosco <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </a>
          </div>
        </nav>

        {/* Menu Lateral Mobile */}
        {mobileMenuOpen && (
          <div role="dialog" aria-modal="true" aria-label="Menu de navegação mobile" className="lg:hidden">
            <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" aria-hidden="true" onClick={() => setMobileMenuOpen(false)} />
            <div id="mobile-menu" className="fixed inset-y-0 right-0 z-50 flex w-full flex-col justify-between bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
              <div>
                <div className="flex items-center justify-between">
                  <a href="/" aria-label="Logiq Medical — Ir para a página inicial" className="-m-1.5 p-1.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2ECFAF]" onClick={() => setMobileMenuOpen(false)}>
                    <Image src="/logo.png" width={150} height={50} alt="Logiq Medical" priority style={{ width: "auto", height: "45px" }} />
                  </a>
                  <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Fechar menu" className="-m-2.5 rounded-md p-2.5 text-gray-700 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2ECFAF]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true" className="h-6 w-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <nav aria-label="Navegação mobile" className="mt-8 flow-root">
                  <ul className="-my-6 space-y-2 py-6">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <a href={item.href} onClick={() => setMobileMenuOpen(false)} className="-mx-3 block rounded-lg px-3 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 hover:text-[#2ECFAF] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2ECFAF]">
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Rodapé Mobile */}
              <div className="border-t border-gray-100 pt-6">
                <a href="#contactos" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center rounded-lg bg-[#0D1B3E] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2ECFAF] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ECFAF]">
                  Fale connosco &rarr;
                </a>
                
                <div className="mt-6 flex justify-center gap-x-6 text-gray-500">
                  {socialLinks.map((item) => (
                    <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.aria} className="hover:text-[#2ECFAF] transition-colors p-1">
                      {item.icon}
                      <span className="sr-only">(abre numa nova aba)</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}