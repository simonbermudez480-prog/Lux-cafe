import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Menu } from "@/components/site/menu-section";
import { Gallery } from "@/components/site/gallery";
import { Experience } from "@/components/site/experience";
import { Visit } from "@/components/site/visit";
import { Testimonials } from "@/components/site/testimonials";
import { InstagramCta } from "@/components/site/instagram-cta";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Experience />
        <Visit />
        <Testimonials />
        <InstagramCta />
      </main>
      <Footer />
    </div>
  );
}
