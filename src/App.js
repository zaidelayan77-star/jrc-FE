import React from "react";
import { Route, Routes } from "react-router-dom";

// Start Main
import Header from "./components/main/Header";
import Footer from "./components/main/Footer";

// Auth Pages

// Start Pages
import Home from "./components/pages/Home";
import AboutUs from "./components/pages/AboutUs";
import OurServices from "./components/pages/OurServices";
import Projects from "./components/pages/Projects";
import ContactUs from "./components/pages/ContactUs";

// Start Admin

// Start Hooks
import Top from './components/Top';
import ScrollToTop from './components/ScrollToTop';
import UseScrollAnimation from './hooks/UseScrollAnimation';

const App = () => {


  return (
    <>
      <Header />
      <Top />

      <Routes>

        {/* Admin Pages */}

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<ContactUs />} />


        {/* Admin Pages */}


      </Routes>

      <Footer />
      <ScrollToTop />
      <UseScrollAnimation />
    </>
  );
};

export default App;