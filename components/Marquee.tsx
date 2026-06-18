const tools = [
  "Microsoft Excel",
  "Power BI",
  "Word",
  "PowerPoint",
  "React",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "SQL",
  "Figma",
]

export default function Marquee() {
  return (
    <section className="py-12 overflow-hidden border-y border-gray-100">
      <div className="flex w-max animate-marquee gap-12">
        {[...tools, ...tools].map((tool, i) => (
          <div
            key={i}
            className="flex items-center gap-2 text-gray-500 font-medium text-2xl whitespace-nowrap"
          >
            <span className="text-[#059669] text-lg">✦</span>
            {tool}
          </div>
        ))}
      </div>
    </section>
  )
}