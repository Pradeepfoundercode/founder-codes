import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Portfolio from '../pages/Portfolio';
import Experts from '../pages/Experts';
import Careers from '../pages/Careers';
import Contact from '../pages/Contact';
import Gallery from '../pages/Gallery';
import Feedback from '../pages/Feedback';
import TechnologyDetail from '../pages/TechnologyDetail';
import ServiceCityPage from '../pages/ServiceCityPage';
import SoftwareDevelopment from '../pages/SoftwareDevelopment';
import Blockchain from '../pages/Blockchain';
import CyberSecurity from '../pages/CyberSecurity';
import DigitalMarketing from '../pages/DigitalMarketing';
import ExperienceDesign from '../pages/ExperienceDesign';
import SeoServices from '../pages/SeoServices';
import Achat from '../pages/Achat';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="experts" element={<Experts />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="software-development" element={<SoftwareDevelopment />} />
        <Route path="blockchain" element={<Blockchain />} />
        <Route path="cyber-security" element={<CyberSecurity />} />
        <Route path="digital-marketing" element={<DigitalMarketing />} />
        <Route path="enterprices" element={<ExperienceDesign />} />
        <Route path="marketing" element={<SeoServices />} />
        <Route path="achat" element={<Achat />} />
        <Route
          path="top-achat-mobile-app-devlopment-company-in-noida"
          element={<Achat />}
        />
        <Route path="technology/:slug" element={<TechnologyDetail />} />
        <Route path=":slug" element={<ServiceCityPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
