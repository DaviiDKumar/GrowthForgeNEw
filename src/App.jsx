
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Homepage from "./pages/Homepage";
import AboutUs from "./pages/AboutUs";
import Pricing from "./pages/Pricing";
import ContactMPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import WhyMetaAdsPage from "./pages/WhyMetaAdsPage";
import WhyWebsitePage from "./pages/WhyWebsitePage";

import ServicePage from "./pages/miniPages/ServicePage";

function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        {/* =========================
            MAIN PAGES
        ========================== */}

        <Route path="/" element={<Homepage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contactus" element={<ContactMPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
        <Route path="/why-meta-ads" element={<WhyMetaAdsPage />} />
        <Route path="/why-website" element={<WhyWebsitePage />} />

        {/* =========================
            SERVICE PAGES
        ========================== */}

        <Route
          path="/services/high-converting-websites"
          element={<ServicePage service="websites" />}
        />

        <Route
          path="/services/meta-ads"
          element={<ServicePage service="meta-ads" />}
        />

        <Route
          path="/services/ui-ux-design"
          element={<ServicePage service="ui-ux" />}
        />

        <Route
          path="/services/seo-visibility"
          element={<ServicePage service="seo" />}
        />

        <Route
          path="/services/conversion-optimisation"
          element={<ServicePage service="conversion" />}
        />

        <Route path="*" element={<Homepage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

