"use client"

import React, { useState, useEffect } from 'react'
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from './ui/button'

const slides = [
  {
    src: "/slide1.jpg",
    alt: "Equipamentos médicos modernos",
    badge: "Grupo Lógica — experiência desde 2015.",
    badgeLink: "Conheça-nos",
    title: "Quando a saúde não pode esperar, a tecnologia tem de ser certa.",
    description:
      "Fornecemos equipamentos médicos de elite para hospitais e clínicas em Angola — com instalação, suporte e formação incluídos.",
    cta: "Ver soluções",
    ctaLink: "#servicos",
    secondaryLink: "Fale com um especialista",
  },
  {
    src: "/slide4.jpg",
    alt: "Equipa médica especializada",
    badge: "Marcas líderes mundiais — Philips, Siemens, Mindray e mais.",
    badgeLink: "Ver marcas",
    title: "Equipamos quem salva vidas. Do procurement à formação.",
    description:
      "Um único parceiro para todo o ciclo — pesquisa, aquisição, instalação, consumíveis e capacitação técnica especializada.",
    cta: "Descubra os nossos serviços",
    ctaLink: "#servicos",
    secondaryLink: "Quem somos",
  },
  {
    src: "/slide3.jpg",
    alt: "Instalação de equipamentos médicos",
    badge: "Presença nacional — em expansão por todo o território.",
    badgeLink: "Contacte-nos",
    title: "Angola merece saúde de excelência. Nós tornamos isso possível.",
    description:
      "Com rigor, agilidade e compromisso, conectamos as melhores tecnologias médicas do mundo às instituições de saúde angolanas.",
    cta: "Fale connosco",
    ctaLink: "#contactos",
    secondaryLink: "Ver casos de sucesso",
  },
]

export default function HeroSection() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    if (!api) return

    api.on("select", () => {
      setAnimating(true)
      setTimeout(() => {
        setCurrent(api.selectedScrollSnap())
        setAnimating(false)
      }, 200)
    })
  }, [api])

  const slide = slides[current]

  return (
    <div className="relative overflow-hidden min-h-screen">

      {/* Carousel de fundo */}
      <div className="absolute inset-0 lg:left-1/2">
        <Carousel
          setApi={setApi}
          className="w-full h-full"
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
          opts={{ loop: true }}
        >
          <CarouselContent className="h-full ml-0">
            {slides.map((s, index) => (
              <CarouselItem key={index} className="pl-0 h-full">
                <div className="relative w-full h-screen">
                  <img
                    src={s.src}
                    alt={s.alt}
                    className="w-full h-full object-cover object-left"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-white via-white/10 to-transparent lg:via-white/2" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Conteúdo — sincronizado com o slide atual */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8 min-h-screen flex items-center">
        <div
          className={`max-w-lg py-24 sm:py-2 transition-all duration-300 ${
            animating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
          }`}
        >
          {/* Badge */}
          <div className="hidden sm:mb-8 sm:flex">
            <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20 bg-white/80 backdrop-blur-sm">
              {slide.badge}{" "}
              <a href="#" className="font-semibold text-[#2ECFAF]">
                <span aria-hidden="true" className="absolute inset-0" />
                {slide.badgeLink} <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Título */}
          <h1 className="text-5xl font-semibold tracking-tight text-balance text-[#0D1B3E] sm:text-4xl">
            {slide.title}
          </h1>

          {/* Descrição */}
          <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            {slide.description}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex gap-x-6 items-center">
            <a
              href={slide.ctaLink}
              className="rounded-full bg-[#2ECFAF] px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#25b89a] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ECFAF]"
            >
              {slide.cta}
            </a>
            <a href="#contactos" className="text-sm/6 font-semibold text-gray-900 flex items-center hover:text-[#2ECFAF] transition-colors">
              {slide.secondaryLink} <span aria-hidden="true" className="ml-1">→</span>
            </a>
          </div>

          {/* Indicadores de slide */}
          <div className="mt-10 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                aria-label={`Ir para slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[#2ECFAF]" : "w-3 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}