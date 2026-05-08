
import DesktopFeature from "./DesktopFeature";
import Hero from "./Hero";
import FAQPage from "./Faq";
import Howwework from "./Howwework";
import ProjectSection from "./Projects";
import Testimonials from "./Testimonials";
import ContactPage from "./Contact";
import BlogSection from "./Blog";
import Footer from "../components/Footer";
import ServicesOverview from "./ServicesOverview";
import AboutUs from "./AboutUs";


function Homepage() {
    return (
        <>
            {/* Sidebar only visible on large screens (≥1024px) */}
           

            {/* Content */}
            <div className="   ">
                <Hero />
                <ServicesOverview />
              
                <AboutUs />
                <DesktopFeature />
                <Howwework />
                <ProjectSection />
                <Testimonials />
                <FAQPage />
                <BlogSection />
                <ContactPage />
                <Footer />

            </div>


        </>
    );
}

export default Homepage;
