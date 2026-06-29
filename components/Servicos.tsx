import { Button } from "@/components/ui/button"

const services = [
  {
    title: "VENDA DE EQUIPAMENTOS",
    description: "Fornecemos equipamentos médicos de marcas líderes mundiais — com instalação, comissionamento e suporte técnico incluídos.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=300&fit=crop",
    alt: "Equipamentos médicos modernos numa sala cirúrgica",
  },
  {
    title: "CONSUMÍVEIS MÉDICOS",
    description: "Gestão e fornecimento contínuo de consumíveis médicos diversos, garantindo que a sua instituição nunca fica sem stock.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    alt: "Consumíveis e materiais médicos",
  },
  {
    title: "FORMAÇÃO TÉCNICA",
    description: "Capacitamos a sua equipa para operar cada equipamento com segurança, rigor e máxima eficiência clínica.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
    alt: "Formação técnica médica",
  },
]

const hours = [
  { day: "Segunda-feira", time: "08:00 - 17:00", highlight: false },
  { day: "Terça-feira", time: "08:00 - 17:00", highlight: false },
  { day: "Quarta-feira", time: "08:00 - 17:00", highlight: false },
  { day: "Quinta-feira", time: "08:00 - 17:00", highlight: false },
  { day: "Sexta-feira", time: "08:00 - 16:00", highlight: false },
  { day: "Sábado", time: "09:00 - 13:00", highlight: true },
]

export default function Servicos() {
  return (
    <div className="isolate px-6 py-8 sm:py-12 lg:px-8">

      {/* Título */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-balance text-[#0D1B3E] sm:text-3xl">
          OS NOSSOS SERVIÇOS
        </h2>
        <div className="flex items-center justify-center gap-2 mt-3">
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Cobrimos todo o ciclo — da aquisição à formação. Um único parceiro
          para todas as necessidades da sua instituição de saúde.
        </p>
      </div>

      {/* Cards + Horário */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-4">

        {/* 3 Cards de serviços */}
        {services.map((service) => (
          <div key={service.title} className="flex flex-col">
            <div className="overflow-hidden">
              <img
                src={service.image}
                alt={service.alt}
                className="w-full h-52 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="flex flex-col items-center text-center pt-5 gap-3">
              <h3 className="font-bold text-sm text-[#0D1B3E] tracking-wide">
                {service.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {service.description}
              </p>
              <Button
                className="mt-2 bg-[#2ECFAF] hover:bg-[#25b89a] text-white text-xs font-bold tracking-widest px-6 rounded-none"
              >
                SABER MAIS »
              </Button>
            </div>
          </div>
        ))}

        {/* Horário de Funcionamento */}
        <div className="border border-gray-200 p-6 shadow-sm">
          <h3 className="font-bold text-[#0D1B3E] text-base mb-4">Horário de Funcionamento</h3>
          <div className="flex flex-col">
            {hours.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-center py-2">
                  <span className={`text-sm ${item.highlight ? "text-[#2ECFAF] font-medium" : "text-gray-700"}`}>
                    {item.day}
                  </span>
                  <span className={`text-sm ${item.highlight ? "text-[#2ECFAF] font-medium" : "text-gray-700"}`}>
                    {item.time}
                  </span>
                </div>
                {i < hours.length - 1 && (
                  <div className="border-b border-dashed border-gray-200" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              Para urgências, contacte-nos diretamente.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}