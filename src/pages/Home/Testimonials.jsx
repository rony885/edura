// import React from "react";

// const Testimonials = () => {
//   return (
//     <section
//       class="testi-area-1 overflow-hidden space-bottom"
//       data-bg-src="assets/img/bg/testi_bg_1.png"
//     >
//       <div
//         class="shape-mockup testi-bg-shape1 jump"
//         data-right="0"
//         data-top="50%"
//       >
//         <img src="assets/img/testimonial/testi-bg-shape_1_1.png" alt="img" />
//       </div>
//       <div
//         class="shape-mockup testi-bg-shape2 spin"
//         data-left="0"
//         data-top="15%"
//       >
//         <img src="assets/img/testimonial/testi-bg-shape_1_2.png" alt="img" />
//       </div>
//       <div class="container">
//         <div class="title-area text-center mb-50">
//           <span class="sub-title">
//             <i class="fal fa-book me-2"></i> Our Students Testimonials
//           </span>
//           <h2 class="sec-title">Students Say’s About Our University</h2>
//         </div>
//         <div class="row">
//           <div class="col-xl-12">
//             <div
//               class="th-carousel testi-slider1 dot-style2 row"
//               id="testimonial-slider1"
//               data-slide-show="2"
//               data-ml-slide-show="2"
//               data-lg-slide-show="1"
//               data-md-slide-show="1"
//               data-dots="true"
//               data-arrows="false"
//             >
//               <div class="col-lg-6">
//                 <div class="testi-box">
//                   <div class="testi-box-bg-shape">
//                     <svg
//                       width="150"
//                       height="137"
//                       viewBox="0 0 150 137"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         d="M0 9.99951C0 4.47666 4.47715 -0.000488281 10 -0.000488281H140C145.523 -0.000488281 150 4.47666 150 9.99951V10.5803C150 13.3951 148.814 16.0796 146.732 17.9747L18.8619 134.394C17.0205 136.07 14.6199 137 12.1297 137H10C4.47715 137 0 132.522 0 127V9.99951Z"
//                         fill="#0D5EF4"
//                       />
//                     </svg>
//                   </div>
//                   <div class="testi-box_content">
//                     <div class="testi-box_img">
//                       <img
//                         src="assets/img/testimonial/testi_1_1.jpg"
//                         alt="Avater"
//                       />
//                     </div>
//                     <p class="testi-box_text">
//                       “Quickly maximize visionary solutions after mission
//                       critical action items productivate premium portals for
//                       impactful -services stinctively negotiate enabled niche
//                       markets via growth strategies”
//                     </p>
//                   </div>
//                   <div class="testi-box_bottom">
//                     <div>
//                       <h3 class="testi-box_name">David H. Smith</h3>
//                       <span class="testi-box_desig">IT Student</span>
//                     </div>
//                     <div class="testi-box_review">
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i> (4.7)
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div class="col-lg-6">
//                 <div class="testi-box">
//                   <div class="testi-box-bg-shape">
//                     <svg
//                       width="150"
//                       height="137"
//                       viewBox="0 0 150 137"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         d="M0 9.99951C0 4.47666 4.47715 -0.000488281 10 -0.000488281H140C145.523 -0.000488281 150 4.47666 150 9.99951V10.5803C150 13.3951 148.814 16.0796 146.732 17.9747L18.8619 134.394C17.0205 136.07 14.6199 137 12.1297 137H10C4.47715 137 0 132.522 0 127V9.99951Z"
//                         fill="#0D5EF4"
//                       />
//                     </svg>
//                   </div>
//                   <div class="testi-box_content">
//                     <div class="testi-box_img">
//                       <img
//                         src="assets/img/testimonial/testi_1_2.jpg"
//                         alt="Avater"
//                       />
//                     </div>
//                     <p class="testi-box_text">
//                       “Quickly maximize visionary solutions after mission
//                       critical action items productivate premium portals for
//                       impactful -services stinctively negotiate enabled niche
//                       markets via growth strategies”
//                     </p>
//                   </div>
//                   <div class="testi-box_bottom">
//                     <div>
//                       <h3 class="testi-box_name">Zara Head Milan</h3>
//                       <span class="testi-box_desig">Regular Student</span>
//                     </div>
//                     <div class="testi-box_review">
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i> (4.7)
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div class="col-lg-6">
//                 <div class="testi-box">
//                   <div class="testi-box-bg-shape">
//                     <svg
//                       width="150"
//                       height="137"
//                       viewBox="0 0 150 137"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         d="M0 9.99951C0 4.47666 4.47715 -0.000488281 10 -0.000488281H140C145.523 -0.000488281 150 4.47666 150 9.99951V10.5803C150 13.3951 148.814 16.0796 146.732 17.9747L18.8619 134.394C17.0205 136.07 14.6199 137 12.1297 137H10C4.47715 137 0 132.522 0 127V9.99951Z"
//                         fill="#0D5EF4"
//                       />
//                     </svg>
//                   </div>
//                   <div class="testi-box_content">
//                     <div class="testi-box_img">
//                       <img
//                         src="assets/img/testimonial/testi_1_1.jpg"
//                         alt="Avater"
//                       />
//                     </div>
//                     <p class="testi-box_text">
//                       “Quickly maximize visionary solutions after mission
//                       critical action items productivate premium portals for
//                       impactful -services stinctively negotiate enabled niche
//                       markets via growth strategies”
//                     </p>
//                   </div>
//                   <div class="testi-box_bottom">
//                     <div>
//                       <h3 class="testi-box_name">David H. Smith</h3>
//                       <span class="testi-box_desig">IT Student</span>
//                     </div>
//                     <div class="testi-box_review">
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i> (4.7)
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div class="col-lg-6">
//                 <div class="testi-box">
//                   <div class="testi-box-bg-shape">
//                     <svg
//                       width="150"
//                       height="137"
//                       viewBox="0 0 150 137"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         d="M0 9.99951C0 4.47666 4.47715 -0.000488281 10 -0.000488281H140C145.523 -0.000488281 150 4.47666 150 9.99951V10.5803C150 13.3951 148.814 16.0796 146.732 17.9747L18.8619 134.394C17.0205 136.07 14.6199 137 12.1297 137H10C4.47715 137 0 132.522 0 127V9.99951Z"
//                         fill="#0D5EF4"
//                       />
//                     </svg>
//                   </div>
//                   <div class="testi-box_content">
//                     <div class="testi-box_img">
//                       <img
//                         src="assets/img/testimonial/testi_1_2.jpg"
//                         alt="Avater"
//                       />
//                     </div>
//                     <p class="testi-box_text">
//                       “Quickly maximize visionary solutions after mission
//                       critical action items productivate premium portals for
//                       impactful -services stinctively negotiate enabled niche
//                       markets via growth strategies”
//                     </p>
//                   </div>
//                   <div class="testi-box_bottom">
//                     <div>
//                       <h3 class="testi-box_name">Zara Head Milan</h3>
//                       <span class="testi-box_desig">Regular Student</span>
//                     </div>
//                     <div class="testi-box_review">
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i>
//                       <i class="fa-solid fa-star-sharp"></i> (4.7)
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;

import React from "react";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules"; // ✅ import modules
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    id: 1,
    name: "David H. Smith",
    designation: "IT Student",
    img: "assets/img/testimonial/testi_1_1.jpg",
    review:
      "Quickly maximize visionary solutions after mission critical action items productivate premium portals for impactful -services stinctively negotiate enabled niche markets via growth strategies",
    rating: 4.7,
  },
  {
    id: 2,
    name: "Zara Head Milan",
    designation: "Regular Student",
    img: "assets/img/testimonial/testi_1_2.jpg",
    review:
      "Quickly maximize visionary solutions after mission critical action items productivate premium portals for impactful -services stinctively negotiate enabled niche markets via growth strategies",
    rating: 4.7,
  },
  {
    id: 3,
    name: "David H. Smith",
    designation: "IT Student",
    img: "assets/img/testimonial/testi_1_1.jpg",
    review:
      "Quickly maximize visionary solutions after mission critical action items productivate premium portals for impactful -services stinctively negotiate enabled niche markets via growth strategies",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Zara Head Milan",
    designation: "Regular Student",
    img: "assets/img/testimonial/testi_1_2.jpg",
    review:
      "Quickly maximize visionary solutions after mission critical action items productivate premium portals for impactful -services stinctively negotiate enabled niche markets via growth strategies",
    rating: 4.7,
  },
];

const Testimonials = () => {
  return (
    <Wrapper>
      <section
        className="testi-area-1 overflow-hidden space-bottom"
        style={{
          backgroundImage: "url('/assets/img/bg/testi_bg_1.png')",
        }}
      >
        {/* Background Shapes */}
        <div
          className="shape-mockup testi-bg-shape1 jump"
          data-right="0"
          data-top="50%"
        >
          <img src="assets/img/testimonial/testi-bg-shape_1_1.png" alt="img" />
        </div>
        <div
          className="shape-mockup testi-bg-shape2 spin"
          data-left="0"
          data-top="15%"
        >
          <img src="assets/img/testimonial/testi-bg-shape_1_2.png" alt="img" />
        </div>

        <div className="container">
          {/* Title */}
          <div className="title-area text-center mb-50">
            <span className="sub-title">
              <i className="fal fa-book me-2"></i> Our Students Testimonials
            </span>
            <h2 className="sec-title">Students Say’s About Our University</h2>
          </div>

          {/* Swiper Slider */}
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            // navigation={true}
            pagination={{ clickable: true }} // Dots
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true} // Infinite loop
            breakpoints={{
              992: { slidesPerView: 2 },
              576: { slidesPerView: 1 },
              425: { slidesPerView: 1 },
              320: { slidesPerView: 1 },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="testi-box">
                  {/* SVG Background */}
                  <div className="testi-box-bg-shape">
                    <svg
                      width="150"
                      height="137"
                      viewBox="0 0 150 137"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 9.99951C0 4.47666 4.47715 -0.000488281 10 -0.000488281H140C145.523 -0.000488281 150 4.47666 150 9.99951V10.5803C150 13.3951 148.814 16.0796 146.732 17.9747L18.8619 134.394C17.0205 136.07 14.6199 137 12.1297 137H10C4.47715 137 0 132.522 0 127V9.99951Z"
                        fill="#0D5EF4"
                      />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="testi-box_content">
                    <div className="testi-box_img">
                      <img src={item.img} alt="Avatar" />
                    </div>
                    <p className="testi-box_text">{item.review}</p>
                  </div>

                  {/* Bottom */}
                  <div className="testi-box_bottom">
                    <div>
                      <h3 className="testi-box_name">{item.name}</h3>
                      <span className="testi-box_desig">
                        {item.designation}
                      </span>
                    </div>
                    <div className="testi-box_review">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fa-solid fa-star-sharp"></i>
                      ))}{" "}
                      ({item.rating})
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section``;

export default Testimonials;
