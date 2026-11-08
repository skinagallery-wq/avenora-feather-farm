import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/components/site/cart";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Products } from "@/components/site/Products";
import { About } from "@/components/site/About";
import { ChickenExperience } from "@/components/site/ChickenExperience";
import { Facilities } from "@/components/site/Facilities";
import { Sustainability } from "@/components/site/Sustainability";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { CartDrawer, Order } from "@/components/site/Order";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useRevealAll } from "@/components/site/hooks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVENORA — Premium Poultry Farm | Nature's Best. Fresh Every Day." },
      { name: "description", content: "AVENORA produces fresh chicken, farm fresh eggs, day-old chicks and free-range poultry with care, quality and innovation." },
      { property: "og:title", content: "AVENORA — Nature's Best. Fresh Every Day." },
      { property: "og:description", content: "Premium poultry farming built on care, quality and innovation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useRevealAll();
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Products />
        <About />
        <ChickenExperience />
        <Facilities />
        <Stats />
        <Sustainability />
        <Testimonials />
        <Order />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
