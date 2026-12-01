import Hero from "./hero/Hero";
import Howwework from "./Howwework";
import ServicesShowcase from "./ServicesShowcase";
import ProjectSection from "./Projects";
import MetaAdsShowcase from "./MetaAdsShowcase";
import Testimonials from "./Testimonials";
import FAQPage from "./Faq";
import BlogSection from "./Blog";
import ContactPage from "./Contact";

function Homepage({ prerender = false }) {
  return (
    <main>
      <Hero prerender={prerender} />
      <Howwework />
      <ServicesShowcase />
      <ProjectSection />
      <MetaAdsShowcase />
      <Testimonials />
      <FAQPage />

      <ContactPage />
      <BlogSection />
    </main>
  );
}

export default Homepage;
