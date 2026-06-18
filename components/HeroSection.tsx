import { ArrowRight, Download } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";



export default function HeroSection() {
  return (
    <div className="overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-7xl py-20">
              <Badge className="text-sm font-medium px-4 mb-6  bg-[#059669] rounded-full">Software Enginner . React Specialist</Badge> 
              <h1 className="text-5xl md:text-7xl font-bold leading">
                Crating <span className=" text-[#059669]">digital</span>
                <br />
                experience with
                <span className="font-serif italic font-normal"> precision</span>
              </h1> 
            
              <p className="max-w-lg mt-6 text-lg/8 text-muted-foreground">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque,
                iste dolor cupiditate blanditiis ratione.
              </p>
                <div className="mt-4 space-x-4">
                <Button size="sm" className=" text-md font-serif rounded-lg p-5">Contacte-me <ArrowRight/> </Button>
                <Button size="sm" variant="ghost" className=" text-md font-serif border border-amber-600 rounded-lg p-5">Download CV <Download/> </Button>
            </div>
            </div>
          </div>
          <div className="relative max-w-md mx-auto sm:-py-1">
            <div
        aria-hidden
        className="relative mx-auto mt-32 max-w-2xl bg-radial from-primary/50 to-transparent to-55% text-left dark:from-primary/25"
      >
        <div className="absolute inset-0 mx-auto w-96 -translate-x-3 -translate-y-12 rounded-[2rem] border border-border/50 bg-background mask-[linear-gradient(to_bottom,#000_50%,transparent_90%)] p-2 sm:-translate-x-6">
          <div className="relative h-96 overflow-hidden rounded-[1.5rem] border p-2 pb-12 before:absolute before:inset-0 before:bg-[repeating-linear-gradient(-45deg,var(--color-border),var(--color-border)_1px,transparent_1px,transparent_6px)] before:opacity-50"></div>
        </div>
        <div className="mx-auto w-80 translate-x-4 rounded-[2rem] border border-border/50 bg-muted mask-[linear-gradient(to_bottom,#000_50%,transparent_90%)] p-2 backdrop-blur-3xl sm:translate-x-8 dark:bg-background/50">
          <div className="space-y-2 overflow-hidden rounded-[1.5rem] border bg-background p-2 shadow-xl dark:bg-white/5 dark:shadow-black dark:backdrop-blur-3xl">
            <img src="/HOPE.png" />

            <div className="rounded-[1rem] bg-muted p-4 pb-16 dark:bg-white/5"></div>
          </div>
        </div>
      </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}
