
import FAQPage from "./Faq";
import Howwework from "./Howwework";
import ProjectSection from "./Projects";
import Testimonials from "./Testimonials";
import ContactPage from "./Contact";
import BlogSection from "./Blog";
import Hero from "./hero/Hero";
import ProblemAds from "./hero/ProblemAds";
import ProblemSearch from "./hero/ProblemSearch";
import TrustBuilt from "./hero/TrustBuilt";
import TrustBuilt2 from "./hero/TrustBuilt2";

function Homepage() {
    return (
        <div>
            <Hero />
            <ProblemAds />
            <TrustBuilt />
            <TrustBuilt2 />
            <ProblemSearch />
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
