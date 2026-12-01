import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import { getRouteMeta } from "./config/routes";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { StudioMotionProvider } from "./components/motion/MotionPrimitives";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SubpageFooter from "./components/SubpageFooter";
import ScrollToTop from "./components/ScrollToTop";
import SeoHead from "./components/SeoHead";
import Homepage from "./pages/Homepage";

// Route-level code splitting for subpages
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Pricing = lazy(() => import("./pages/Pricing"));
const ContactMPage = lazy(() => import("./pages/ContactPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const WhyMetaAdsPage = lazy(() => import("./pages/WhyMetaAdsPage"));
const WhyWebsitePage = lazy(() => import("./pages/WhyWebsitePage"));
const AISearchVisibilityPage = lazy(() =>
  import("./pages/AISearchVisibilityPage")
);
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServicePage = lazy(() => import("./pages/miniPages/ServicePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      className="flex min-h-[75vh] items-center justify-center bg-[var(--gb-bg)] text-[var(--gb-ink-muted)]"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em]">
        Loading
      </span>
    </div>
  );
}

function App({ prerender = false }) {
  const { pathname } = useLocation();
  const { theme, isSubpage } = getRouteMeta(pathname);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useSmoothScroll({ pathname, enabled: !prerender });

  return (
    <StudioMotionProvider reducedMotion={prerender ? "always" : "user"}>
      <div data-theme={theme} className="min-h-screen gb-surface">
        <SeoHead />
        <ScrollToTop />

        <Navbar />

        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Homepage prerender={prerender} />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contactus" element={<ContactMPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            <Route path="/why-meta-ads" element={<WhyMetaAdsPage />} />
            <Route path="/why-website" element={<WhyWebsitePage />} />
            <Route
              path="/ai-search-visibility"
              element={<AISearchVisibilityPage />}
            />
            <Route path="/services" element={<ServicesPage />} />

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

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        {isSubpage ? <SubpageFooter /> : <Footer />}
      </div>
    </StudioMotionProvider>
  );
}

export default App;
