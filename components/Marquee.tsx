const brands = [
  { name: "Mindray", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Mindray_logo.svg/320px-Mindray_logo.svg.png" },
  { name: "Philips", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Philips_logo_new.svg/320px-Philips_logo_new.svg.png" },
  { name: "Siemens Healthineers", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Siemens-healthineers-logo.svg/320px-Siemens-healthineers-logo.svg.png" },
  { name: "GE HealthCare", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/GE_HealthCare_logo.svg/320px-GE_HealthCare_logo.svg.png" },
  { name: "Dräger", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Draeger_Logo.svg/320px-Draeger_Logo.svg.png" },
  { name: "B. Braun", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/B._Braun_Logo.svg/320px-B._Braun_Logo.svg.png" },
  { name: "EDAN", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Edan_Instruments_logo.svg/320px-Edan_Instruments_logo.svg.png" },
]

export default function Marquee() {
  return (
    <section className="py-12 overflow-hidden border-y border-gray-100">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-8">
        Marcas de Confiança
      </p>
      <div className="flex w-max animate-marquee gap-16 items-center">
        {[...brands, ...brands].map((brand, i) => (
          <div
            key={i}
            className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
          >
            <img
              src={brand.logo}
              alt={brand.name}
              className="h-8 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  )
}