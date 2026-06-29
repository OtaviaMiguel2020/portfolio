"use client"

import { useState } from "react"

const categories = ["Todos", "Equipamentos", "Consumíveis", "Instalação", "Formação"]

const images = [
  {
    src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=300&fit=crop",
    alt: "Sala cirúrgica com equipamentos modernos",
    category: "Equipamentos",
  },
  {
    src: "https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?w=400&h=300&fit=crop",
    alt: "Equipamento de diagnóstico por imagem",
    category: "Equipamentos",
  },
  {
    src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    alt: "Consumíveis médicos diversos",
    category: "Consumíveis",
  },
  {
    src: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=300&fit=crop",
    alt: "Material descartável médico",
    category: "Consumíveis",
  },
  {
    src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop",
    alt: "Instalação de equipamento médico",
    category: "Instalação",
  },
  {
    src: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop",
    alt: "Técnico a instalar equipamento hospitalar",
    category: "Instalação",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
    alt: "Formação técnica médica",
    category: "Formação",
  },
  {
    src: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&h=300&fit=crop",
    alt: "Sessão de formação para profissionais de saúde",
    category: "Formação",
  },
]

export default function Galeria() {
  const [active, setActive] = useState("Todos")

  const filtered =
    active === "Todos" ? images : images.filter((img) => img.category === active)

  return (
    <div className="isolate px-6 py-16 lg:px-8">

      {/* Título */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-[#0D1B3E] sm:text-3xl">
          O NOSSO TRABALHO
        </h2>
        <div className="flex items-center justify-center gap-2 mt-3">
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
        </div>
        <p className="mt-4 text-sm text-gray-500">
          Da entrega à instalação, cada projeto reflete o nosso compromisso com
          a qualidade e a evolução da saúde em Angola.
        </p>
      </div>

      {/* Filtros */}
      <div className="mt-10 border-t border-b border-gray-200 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-sm font-medium transition-colors ${
                active === cat
                  ? "text-[#2ECFAF]"
                  : "text-gray-700 hover:text-[#2ECFAF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de imagens */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 max-w-6xl mx-auto">
        {filtered.map((img, i) => (
          <div key={i} className="overflow-hidden group cursor-pointer relative">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* Overlay com alt text no hover */}
            <div className="absolute inset-0 bg-[#0D1B3E]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center px-3">
              <p className="text-white text-xs text-center font-medium">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}