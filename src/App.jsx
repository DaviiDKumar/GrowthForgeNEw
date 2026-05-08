import { Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Navbar from './components/Navbar' // Ensure this component name is correct (Navebar vs Navbar)

// Import the Service Page components
import ServicesMain from './mainPages/ServicesMain'
import Website from './mainPages/Website'
import GraphicDesign from './mainPages/GraphicDesign'
import AdsMarketing from './mainPages/AdsMarketing'
import ServicePageLayout from './mainPages/ServicePageOutlet'
import Blog from './mainPages/Blog'
import ContactPage from './pages/Contact'
import MainPageLayout from './components/MainPageLayout'
import Pricing from './components/Pricing'
import AboutUsMain from './components/AboutUsMain'


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Homepage - Usually starts with a Hero, so we handle padding inside Hero or here */}
        <Route path="/" element={<Homepage />} />

        {/* Other Pages - Using the Layout for automatic top spacing */}
        <Route path="/aboutus" element={<MainPageLayout><AboutUsMain /></MainPageLayout>} />
        <Route path="/contactus" element={<MainPageLayout><ContactPage /></MainPageLayout>} />
        <Route path="/blog" element={<MainPageLayout><Blog /></MainPageLayout>} />
        <Route path="/pricing" element={<MainPageLayout><Pricing /></MainPageLayout>} />

        {/* Services */}
        <Route path="/services" element={<ServicePageLayout />}>
          <Route index element={<ServicesMain />} />
          <Route path="website" element={<Website />} />
          <Route path="ads-marketing" element={<AdsMarketing />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;