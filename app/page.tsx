import Galeria from "@/components/Galeria";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Servicos from "@/components/Servicos";
import SobreNos from "@/components/SobreNos";


export default function Page() {
  return (
    <div>
      <Navbar/>
      <main>
        <section>
          <HeroSection/>
        </section>
        <section>
        <SobreNos/>
        </section>
        <section>
          <Servicos/>
        </section>
        <section>
          <Galeria/>
        </section>
        <section>
          <Marquee/>
        </section>
      </main>
    </div>
  )
}
