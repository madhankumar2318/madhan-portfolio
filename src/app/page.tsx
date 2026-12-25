import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#040917] text-[#F5F7FA]">
      {/* Continuous ambient lighting palette matching the Hero studio picture */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 45% at 82% 22%, rgba(41, 55, 221, 0.14) 0%, transparent 70%), radial-gradient(50% 45% at 15% 58%, rgba(124, 58, 237, 0.1) 0%, transparent 70%), radial-gradient(55% 45% at 85% 85%, rgba(76, 141, 255, 0.1) 0%, transparent 70%), linear-gradient(180deg, #040917 0%, #050c1f 35%, #060d22 68%, #040917 100%)",
        }}
      />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
