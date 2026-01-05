import React from "react";
import HeroArea from "./HeroArea";
import Categories from "./Categories";
import AboutUniversity from "./AboutUniversity";
import PopularCourses from "./PopularCourses";
import GetOnlineCourses from "./GetOnlineCourses";
import WhyChooseUs from "./WhyChooseUs";
import Offer from "./Offer";
import Team from "./Team";

const Home = () => {
  return (
    <div>
      <HeroArea />
      <Categories />
      <AboutUniversity />
      <PopularCourses />
      <GetOnlineCourses />
      <WhyChooseUs />
      <Offer />
      <Team />
    </div>
  );
};

export default Home;
