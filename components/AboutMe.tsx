export default function AboutMe() {
  return (
    <div className="mx-auto max-w-2xl py-13 sm:py-8 lg:py-11">
      <div className="hidden sm:mb-8 sm:flex sm:justify-center">
        <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
          {" "}
          <a href="#" className="font-semibold text-[#059669]">
            <span aria-hidden="true" className="absolute inset-0" />
            Sobre mim <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
      <div className="text-center">
        <h1 className="font-sans text-5xl font-bold tracking-tight text-balance text-gray-900 sm:text-5xl">
          Descubra minha <span className="text-[#059669]">história</span>
        </h1>
        <p className="sm:text-md/8 mt-4 text-lg font-medium text-pretty text-gray-500">
          Transformo problemas complexos em soluções digitais elegantes e
          centradas no usuário.
        </p>
      </div>

      
    </div>
  )
}
