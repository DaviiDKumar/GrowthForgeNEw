
import DesktopFeature from "./DesktopFeature";

import FAQPage from "./Faq";
import Howwework from "./Howwework";
import ProjectSection from "./Projects";
import Testimonials from "./Testimonials";
import ContactPage from "./Contact";
import BlogSection from "./Blog";
import Footer from "../components/Footer";
import ServicesOverview from "./ServicesOverview";
import AboutUs from "./AboutUs";
import Hero from "./hero/Hero";
import ProblemAds from "./hero/ProblemAds";
import ProblemWebsite from "./hero/ProblemWebsite";
import ProblemSearch from "./hero/ProblemSearch";
import TrustBuilt from "./hero/Transition";
import Transition from "./hero/TrustBuilt";


function Homepage() {
    return (
        <>
            {/* Sidebar only visible on large screens (≥1024px) */}


            {/* Content */}
            <div className="   ">
                <Hero />
                <ProblemAds />
                <ProblemWebsite />
                <ProblemSearch />
                <TrustBuilt />
                <Transition />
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
