import { ShieldCheck, Wrench, ShoppingCart, GraduationCap } from "lucide-react"

const services = [
  {
    title: "Equipamentos de Elite",
    description: "Trabalhamos exclusivamente com marcas certificadas internacionalmente — Philips, Siemens, Mindray e mais.",
    icon: ShieldCheck,  // certificação / confiança
    side: "left",
  },
  {
    title: "Instalação & Suporte",
    description: "Do comissionamento ao pós-venda, a nossa equipa técnica garante que cada equipamento funciona no seu máximo.",
    icon: Wrench,  // instalação / suporte técnico
    side: "left",
  },
  {
    title: "Procurement Especializado",
    description: "Pesquisamos e negociamos internacionalmente para garantir o melhor equipamento ao melhor custo para Angola.",
    icon: ShoppingCart,  // compra / procurement
    side: "right",
  },
  {
    title: "Formação Técnica-Médica",
    description: "Capacitamos profissionais de saúde para operar equipamentos com segurança, rigor e máxima eficiência.",
    icon: GraduationCap,  // formação / educação
    side: "right",
  },
]

const leftServices = services.filter((s) => s.side === "left")
const rightServices = services.filter((s) => s.side === "right")

const stats = [
  { title: "GRUPO LÓGICA", subtitle: "EXPERIÊNCIA NO MERCADO DESDE 2015." },
  { title: "COBERTURA NACIONAL", subtitle: "EM EXPANSÃO POR TODO O TERRITÓRIO ANGOLANO." },
  { title: "MARCAS LÍDERES MUNDIAIS", subtitle: "PHILIPS, SIEMENS, MINDRAY E MUITO MAIS." },
]

export default function SobreNos() {
  return (
    <div className="isolate px-6 py-8 sm:py-20 lg:px-8">

      {/* Título */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-balance text-[#0D1B3E] sm:text-3xl">
          O QUE NOS TORNA DIFERENTES
        </h2>
        <div className="flex items-center justify-center gap-2 mt-3">
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
          <span className="block w-10 h-0.5 bg-[#2ECFAF]" />
        </div>
        <p className="mt-4 text-sm text-gray-600">
          Não somos apenas fornecedores — somos parceiros estratégicos das instituições
          de saúde angolanas, do primeiro contacto ao suporte contínuo.
        </p>
      </div>

      {/* Serviços + Médico */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">

        {/* Esquerda */}
        <div className="flex flex-col gap-12">
          {leftServices.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="flex flex-col items-end text-right gap-2">
                <div className="flex items-center gap-3">
                  <div>
                    <h3 className="font-medium text-[18px] text-[#0D1B3E]">{service.title}</h3>
                  </div>
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-[#2ECFAF]" strokeWidth={1.5} />
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Centro — médico */}
        <div className="flex justify-center items-end">
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&object-position=top"
            alt="Profissional de saúde LogiQ Medical"
            className="h-80 object-cover object-top"
          />
        </div>

        {/* Direita */}
        <div className="flex flex-col gap-12">
          {rightServices.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="flex flex-col items-start text-left gap-2">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-[#2ECFAF]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-medium text-[18px] text-[#0D1B3E]">{service.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Banner inferior */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 max-w-6xl mx-auto">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#0D1B3E] px-8 py-8 text-center border-r border-white/10 last:border-r-0"
          >
            <p className="font-bold text-[#2ECFAF] text-sm tracking-wide">{stat.title}</p>
            <p className="mt-1 text-white/70 text-xs tracking-wider">{stat.subtitle}</p>
          </div>
        ))}
      </div>

    </div>
  )
}