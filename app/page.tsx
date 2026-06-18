import AboutMe from "@/components/AboutMe"
import HeroSection from "@/components/HeroSection"
import Marquee from "@/components/Marquee"
import Navbar from "@/components/Navbar"

export default function Page() {
  return (
    <div>
      <div className="bg-hero">
        <Navbar />
        <HeroSection />
      </div>
      <div className="bg-[#f8f8f8]">
        <Marquee />
        <AboutMe />
      </div>
    </div>
  )
}
