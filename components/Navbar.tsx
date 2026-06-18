"use client"

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "./ui/button"
import { Menu, MessageCircle } from "lucide-react"

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projectos", href: "#projectos" },
  { label: "Competências", href: "#competencias" },
  { label: "Contacto", href: "#contacto" },
]

export default function Navbar() {
  return (
    <nav
      aria-label="Menu principal"
      className="px-4 py-4 md:px-10 lg:px-20"
    >
      <div className="flex items-center justify-between rounded-full bg-white px-8 py-3 shadow-[0_0_50px_1px_rgba(0,0,0,0.1)]">

        {/* Logo / Nome */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ backgroundColor: "#059669" }}
            aria-hidden="true"
          >
            EM
          </div>
          <span className="text-lg font-semibold">Esperança Miguel</span>
        </div>

        {/* Menu Desktop */}
        <ul className="hidden gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botão Contacto — apenas Desktop */}
        <div className="hidden md:flex">
          <Button size="lg" className="font-semibold" asChild>
            <a
              href="https://wa.me/244XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Entrar em Contacto
            </a>
          </Button>
        </div>

        {/* Menu Mobile — usa Sheet do shadcn */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Abrir menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
              <ul className="mt-8 flex flex-col gap-6">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Botão Contacto no Mobile */}
              <div className="mt-8">
                <Button size="lg" className="w-full font-semibold" asChild>
                  <a
                    href="https://wa.me/244XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Entrar em Contacto
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </nav>
  )
}