import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Portfolio from '../pages/Portfolio';
import Experts from '../pages/Experts';
import Careers from '../pages/Careers';
import Privacy from '../pages/Privacy';
import Contact from '../pages/Contact';
import Gallery from '../pages/Gallery';
import TechnologyDetail from '../pages/TechnologyDetail';
import ServiceCityPage from '../pages/ServiceCityPage';
import SoftwareDevelopment from '../pages/SoftwareDevelopment';
import Blockchain from '../pages/Blockchain';
import ExperienceDesign from '../pages/ExperienceDesign';
import SeoServices from '../pages/SeoServices';
import Achat from '../pages/Achat';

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
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="software-development" element={<SoftwareDevelopment />} />
        <Route path="blockchain" element={<Blockchain />} />
        <Route path="enterprices" element={<ExperienceDesign />} />
        <Route path="marketing" element={<SeoServices />} />
        <Route path="achat" element={<Achat />} />
        <Route
          path="top-achat-mobile-app-devlopment-company-in-noida"
          element={<Achat />}
        />
        <Route
          path="technology/php-developer"
          element={<TechnologyDetail slug="php-developer" />}
        />
        <Route
          path="technology/laravel-developer"
          element={<TechnologyDetail slug="laravel-developer" />}
        />
        <Route path="technology/:slug" element={<TechnologyDetail />} />
        <Route path=":slug" element={<ServiceCityPage />} />
      </Route>
    </Routes>
  );
}
