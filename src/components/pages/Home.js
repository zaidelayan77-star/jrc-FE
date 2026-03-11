import React from "react";
import HeroLandingHome from "../section/HeroLandingHome";
import AboutSection from "../section/AboutSection";
import StatisticsSection from "../section/StatisticsSection";
import ProjectsSection from "../section/ProjectsSection";
import OurClientsSection from "../section/OurClientsSection";
import IsoCertificatesSection from "../section/IsoCertificatesSection";
import OurSisterCompaniesSection from "../section/OurSisterCompaniesSection";

export default function Home() {
    return (
        <>
            <HeroLandingHome />
            <AboutSection />
            <StatisticsSection />
            <ProjectsSection />
            <OurClientsSection />
            <IsoCertificatesSection />
            <OurSisterCompaniesSection />
        </>
    );
}