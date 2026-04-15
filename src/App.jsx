import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Volunteer from "./pages/Volunteer";
import Contact from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";
import DonationModal from "./components/DonationModal";
import DayInLifeModal from "./components/DayInLifeModal";

function App() {
  const location = useLocation();
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  // Prevent background scroll
  useEffect(() => {
    if (isDonationModalOpen || isVisitModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isDonationModalOpen, isVisitModalOpen]);

  // Handle hash scrolling on navigation
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        // Small delay to ensure content is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location]);

  const openDonation = () => setIsDonationModalOpen(true);
  const openVisit = () => setIsVisitModalOpen(true);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home onDonate={openDonation} onVisit={openVisit} />} />
        <Route path="/about" element={<About onVisit={openVisit} />} />
        <Route path="/volunteer" element={<Volunteer onVisit={openVisit} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services/:slug" element={<ServiceDetail onVisit={openVisit} />} />
      </Routes>

      <Footer onDonate={openDonation} />
      
      <DonationModal 
        isOpen={isDonationModalOpen} 
        onClose={() => setIsDonationModalOpen(false)} 
      />

      <DayInLifeModal 
        isOpen={isVisitModalOpen} 
        onClose={() => setIsVisitModalOpen(false)} 
      />
    </>
  );
}

export default App;