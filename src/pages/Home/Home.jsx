import React from "react";
import HeroArea from "./HeroArea";
import Categories from "./Categories";
// import AboutUniversity from "./AboutUniversity";
import PopularCourses from "./PopularCourses";
import GetOnlineCourses from "./GetOnlineCourses";
import WhyChooseUs from "./WhyChooseUs";
import Offer from "./Offer";
// import Team from "./Team";
import FeaturedEvents from "./FetauredEvents";
import TrustedPartners from "./TrustedPartners";
import Testimonials from "./Testimonials";
// import Blog from "./Blog";

const Home = () => {
  return (
    <div>
      <HeroArea />
      <Categories />
      {/* <AboutUniversity /> */}
      <WhyChooseUs />
      <PopularCourses />
      <Offer />
      {/* <Team /> */}
      <FeaturedEvents />
      <GetOnlineCourses />
      <TrustedPartners />
      <Testimonials />
      {/* <Blog /> */}
    </div>
  );
};

export default Home;
