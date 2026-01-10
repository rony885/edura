import React from "react";
import { Link } from "react-router-dom";

const AboutInfo = () => {
  // Service data array
  const services = [
    {
      icon: "/assets/img/icon/service-icon-3-1.svg",
      title: "Learn From Anywhere",
      text: `Competently unleash competitive initiatives for alternative interfaces. Enthusiastically supply resource leveling platforms.`,
    },
    {
      icon: "/assets/img/icon/service-icon-3-2.svg",
      title: "Expert Instructor",
      text: `Competently unleash competitive initiatives for alternative interfaces. Enthusiastically supply resource leveling platforms.`,
    },
    {
      icon: "/assets/img/icon/service-icon-3-3.svg",
      title: "24/7 Live Support",
      text: `Competently unleash competitive initiatives for alternative interfaces. Enthusiastically supply resource leveling platforms.`,
    },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/bg/breadcumb-bg.jpg')",
        }}
        data-overlay="title"
        data-opacity="8"
      >
        <div
          className="breadcumb-shape"
          style={{
            backgroundImage: "url('/assets/img/bg/breadcumb_shape_1_1.png')",
          }}
        />

        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">About Us</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="overflow-hidden space">
        <div className="container">
          <div className="title-area text-center">
            <span className="sub-title">
              <i className="fal fa-book me-2"></i> What We Do
            </span>
            <h2 className="sec-title">Online Education Tailored to You</h2>
          </div>

          <div className="row gy-4 justify-content-center">
            {services.map((service, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="service-card style3">
                  <div className="service-card-content">
                    <div className="service-card-icon">
                      <img src={service.icon} alt="Icon" />
                    </div>
                    <h3 className="box-title">{service.title}</h3>
                    <p className="service-card-text">{service.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutInfo;
