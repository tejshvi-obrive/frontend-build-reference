import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Services } from "@/components/sections/Services";
import { Clients } from "@/components/sections/Clients";
import { Projects } from "@/components/sections/Projects";
import { Statistics } from "@/components/sections/Statistics";
import { Programs } from "@/components/sections/Programs";
import { MethodBanner } from "@/components/sections/MethodBanner";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <main className="bg-black text-white">
        <Services />
        <Clients />
        <Projects />
        <Statistics />
        <Programs />
        <MethodBanner />
      </main>
      <Footer />
    </>
  );
}
