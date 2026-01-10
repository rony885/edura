import React from "react";
import AboutInfo from "./AboutInfo";
import AboutUniversity from "./AboutUniversity";
import Counter from "./Counter";
import Instructor from "./Instructor";
// import PopularCourses from "./PopularCourses";
// import Blog from "./Blog";

const About = () => {
  return (
    <div>
      <AboutInfo />
      <AboutUniversity />
      <Counter />
      <Instructor />
      {/* <PopularCourses /> */}
      {/* <Blog /> */}
    </div>
  );
};

export default About;
