import Hero from "./hero/Hero";
import Howwework from "./Howwework";
import ServicesShowcase from "./ServicesShowcase";
import ProjectSection from "./Projects";
import Testimonials from "./Testimonials";
import FAQPage from "./Faq";
import BlogSection from "./Blog";
import ContactPage from "./Contact";

function Homepage() {
  return (
    <main>
      <Hero />
      <Howwework />
      <ServicesShowcase />
      <ProjectSection />
      <Testimonials />
      <FAQPage />

      <ContactPage />
      <BlogSection />
    </main>
  );
}

export default Homepage;
