import React from "react";
import Hero from "../Components/Hero";
import AboutMe from "../Components/AboutMe";
import Footer from "../layout/Footer";
import WorkBadge from "../Components/WorkBadge";
import Reviews from "../Components/Reviews";
import TopProject from "../Components/TopProject";
import AnimeLander from "../landing/AnimeLander";
import TrustCards from "../Components/TrustCards";
const Home = () => {
  return (
    <div className="min-h-screen w-full pt-25">
      <Hero />
      {/* <AnimeLander/> */}
      <AboutMe />
      <TopProject />
      <Reviews />
      {/* <TrustCards /> */}
      {/* <WorkBadge /> */}
      <Footer />
    </div>
  );
};

export default Home;
