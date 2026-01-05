// import React from "react";

// const Categories = () => {
//   return (
//     <div className="space-top">
//       <div className="container">
//         <div className="category-sec-wrap">
//           <div className="shape-mockup category-shape-arrow d-xl-block d-none">
//             <img src="/assets/img/normal/category-arrow.svg" alt="img" />
//           </div>
//           <div className="row">
//             <div className="col-xl-4">
//               <div className="title-area mb-25 mb-lg-0 text-xl-start text-center">
//                 <span className="sub-title">
//                   <i className="fal fa-book me-2"></i> Courses Categories
//                 </span>
//                 <h2 className="sec-title">Explore Top Categories</h2>
//                 <a href="course.html" className="th-btn">
//                   View All Category
//                   <i className="fa-regular fa-arrow-right ms-2"></i>
//                 </a>
//               </div>
//             </div>
//             <div className="col-xl-8">
//               <div
//                 className="row slider-shadow th-carousel category-slider"
//                 data-slide-show="4"
//                 data-ml-slide-show="3"
//                 data-md-slide-show="3"
//                 data-sm-slide-show="2"
//                 data-arrows="true"
//                 data-xl-arrows="true"
//               >
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="/assets/img/icon/cat-1_1.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Web Development</a>
//                       </h3>
//                       <p className="category-card_text">56+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_2.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Digital Marketing</a>
//                       </h3>
//                       <p className="category-card_text">50+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_3.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">UI/UX Design</a>
//                       </h3>
//                       <p className="category-card_text">36+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_4.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Graphic Design</a>
//                       </h3>
//                       <p className="category-card_text">24+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_1.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Web Development</a>
//                       </h3>
//                       <p className="category-card_text">56+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_2.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Digital Marketing</a>
//                       </h3>
//                       <p className="category-card_text">50+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_3.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">UI/UX Design</a>
//                       </h3>
//                       <p className="category-card_text">36+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="col-md-6 col-xl-4">
//                   <div className="category-card">
//                     <div className="category-card_icon">
//                       <img src="assets/img/icon/cat-1_4.svg" alt="imagee" />
//                     </div>
//                     <div className="category-card_content">
//                       <h3 className="category-card_title">
//                         <a href="course.html">Graphic Design</a>
//                       </h3>
//                       <p className="category-card_text">24+ Courses</p>
//                       <a href="course-details.html" className="th-btn">
//                         Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Categories;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    title: "Web Development",
    courses: "56+ Courses",
    icon: "/assets/img/icon/cat-1_1.svg",
  },
  {
    id: 2,
    title: "Digital Marketing",
    courses: "50+ Courses",
    icon: "/assets/img/icon/cat-1_2.svg",
  },
  {
    id: 3,
    title: "UI/UX Design",
    courses: "36+ Courses",
    icon: "/assets/img/icon/cat-1_3.svg",
  },
  {
    id: 4,
    title: "Graphic Design",
    courses: "24+ Courses",
    icon: "/assets/img/icon/cat-1_4.svg",
  },
  {
    id: 5,
    title: "Web Development",
    courses: "56+ Courses",
    icon: "/assets/img/icon/cat-1_1.svg",
  },
  {
    id: 6,
    title: "Digital Marketing",
    courses: "50+ Courses",
    icon: "/assets/img/icon/cat-1_2.svg",
  },
  {
    id: 7,
    title: "UI/UX Design",
    courses: "36+ Courses",
    icon: "/assets/img/icon/cat-1_3.svg",
  },
  {
    id: 8,
    title: "Graphic Design",
    courses: "24+ Courses",
    icon: "/assets/img/icon/cat-1_4.svg",
  },
];

const Categories = () => {
  return (
    <div className="space-top">
      <div className="container">
        <div className="category-sec-wrap">
          <div className="shape-mockup category-shape-arrow d-xl-block d-none">
            <img src="/assets/img/normal/category-arrow.svg" alt="img" />
          </div>

          <div className="row">
            {/* LEFT CONTENT */}
            <div className="col-xl-4">
              <div className="title-area mb-25 mb-lg-0 text-xl-start text-center">
                <span className="sub-title">
                  <i className="fal fa-book me-2"></i> Courses Categories
                </span>
                <h2 className="sec-title">Explore Top Categories</h2>
                <Link to="/course" className="th-btn">
                  View All Category
                  <i className="fa-regular fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>

            {/* REACT SLIDER */}
            <div className="col-xl-8">
              <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={30}
                breakpoints={{
                  0: { slidesPerView: 2 },
                  576: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1200: { slidesPerView: 4 },
                }}
                className="category-slider slider-shadow"
              >
                {categories.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="category-card">
                      <div className="category-card_icon">
                        <img src={item.icon} alt={item.title} />
                      </div>
                      <div className="category-card_content">
                        <h3 className="category-card_title">
                          <Link to="/course">{item.title}</Link>
                        </h3>
                        <p className="category-card_text">{item.courses}</p>
                        <Link to="/course-details" className="th-btn">
                          Learn More
                          <i className="fa-solid fa-arrow-right ms-1"></i>
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
