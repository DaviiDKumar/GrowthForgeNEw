
import FAQPage from "./Faq";
import Howwework from "./Howwework";
import ProjectSection from "./Projects";
import Testimonials from "./Testimonials";
import ContactPage from "./Contact";
import BlogSection from "./Blog";
import Hero from "./hero/Hero";

function Homepage() {
    return (
        <div>
            <Hero />
            <Howwework />
            <ProjectSection />
            <Testimonials />
            <FAQPage />
            <BlogSection />
            <ContactPage />
        </div>
    );
}

export default Homepage;
