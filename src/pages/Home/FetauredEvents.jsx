// import React from "react";

// const FetauredEvents = () => {
//   return (
//     <section
//       class="space"
//       style={{ backgroundImage: "url('/assets/img/bg/event-bg_1.png')" }}
//     >
//       <div
//         class="shape-mockup event-shape1 jump"
//         data-top="0"
//         data-left="-60px"
//       >
//         <img src="assets/img/team/team-shape_1_1.png" alt="img" />
//       </div>
//       <div class="container">
//         <div class="title-area text-center">
//           <span class="sub-title">
//             <i class="fal fa-book me-2"></i> Fetaured Events
//           </span>
//           <h2 class="sec-title">Our Upcoming Events</h2>
//         </div>
//         <div
//           class="row slider-shadow event-slider-1 th-carousel gx-70"
//           data-slide-show="3"
//           data-lg-slide-show="3"
//           data-md-slide-show="1"
//           data-sm-slide-show="1"
//           data-xs-slide-show="1"
//           data-arrows="true"
//         >
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-1.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author1.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">David Smith</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>259, NewYork,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>08:00 am - 10:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     What Soul Can Tech Us About Web Design
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-2.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author2.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Adam Jhon</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Hilton, NewYork,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>10:00 am - 11:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Embrace the world of online education
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-3.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author3.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Michael Rich</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>147, Green Road
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>11:00 am - 12:00 pm
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Gain insights into how parents can support
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-4.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author4.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Anadi Juila</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Kipling, London,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>08:00 am - 10:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Exploring New Frontiers in Education
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-5.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author1.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">David Smith</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Paris, France,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>10:00 am - 11:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     A Journey of Educational Excellence
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-6.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author2.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Adam Jhon</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Broly, NewYork,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>11:00 am - 12:00 pm
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Unleashing the Potential of Education
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-7.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author3.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Michael Rich</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Easton, USA,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>08:00 am - 10:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Preparing Students for Tomorrow,s Challenges
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-8.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author4.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">Anadi Juila</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Sharjah, UAE,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>10:00 am - 11:00 am
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Embracing Technology in Education
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div class="col-lg-6 col-xl-4">
//             <div class="event-card">
//               <div
//                 class="event-card_img"
//                 data-mask-src="assets/img/event/event_img-shape.png"
//               >
//                 <img src="assets/img/event/event_img-9.png" alt="event" />
//               </div>
//               <div class="event-card_content">
//                 <div class="event-author">
//                   <div class="avater">
//                     <img
//                       src="assets/img/event/event-author1.png"
//                       alt="avater"
//                     />
//                   </div>
//                   <div class="details">
//                     <span class="author-name">David Smith</span>
//                     <p class="author-desig">Chief - Executive</p>
//                   </div>
//                 </div>
//                 <div class="event-meta">
//                   <p>
//                     <i class="fal fa-location-dot"></i>Al Road, Dubai,
//                   </p>
//                   <p>
//                     <i class="fal fa-clock"></i>11:00 am - 12:00 pm
//                   </p>
//                 </div>
//                 <h3 class="event-card_title">
//                   <a href="event-details.html">
//                     Redefining Learning for the 21st Century
//                   </a>
//                 </h3>
//                 <div class="event-card_bottom">
//                   <a href="event-details.html" class="th-btn">
//                     View Event <i class="far fa-arrow-right ms-1"></i>
//                   </a>
//                 </div>
//                 <div class="event-card-shape jump">
//                   <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FetauredEvents;

// import React from "react";

// import styled from 'styled-components';
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// // Event data
// const events = [
//   {
//     id: 1,
//     img: "assets/img/event/event_img-1.png",
//     authorImg: "assets/img/event/event-author1.png",
//     authorName: "David Smith",
//     authorDesig: "Chief - Executive",
//     location: "259, NewYork",
//     time: "08:00 am - 10:00 am",
//     title: "What Soul Can Tech Us About Web Design",
//     link: "event-details.html",
//   },
//   {
//     id: 2,
//     img: "assets/img/event/event_img-2.png",
//     authorImg: "assets/img/event/event-author2.png",
//     authorName: "Adam Jhon",
//     authorDesig: "Chief - Executive",
//     location: "Hilton, NewYork",
//     time: "10:00 am - 11:00 am",
//     title: "Embrace the world of online education",
//     link: "event-details.html",
//   },
//   {
//     id: 3,
//     img: "assets/img/event/event_img-3.png",
//     authorImg: "assets/img/event/event-author3.png",
//     authorName: "Michael Rich",
//     authorDesig: "Chief - Executive",
//     location: "147, Green Road",
//     time: "11:00 am - 12:00 pm",
//     title: "Gain insights into how parents can support",
//     link: "event-details.html",
//   },
//     {
//     id: 1,
//     img: "assets/img/event/event_img-1.png",
//     authorImg: "assets/img/event/event-author1.png",
//     authorName: "David Smith",
//     authorDesig: "Chief - Executive",
//     location: "259, NewYork",
//     time: "08:00 am - 10:00 am",
//     title: "What Soul Can Tech Us About Web Design",
//     link: "event-details.html",
//   },
//   {
//     id: 2,
//     img: "assets/img/event/event_img-2.png",
//     authorImg: "assets/img/event/event-author2.png",
//     authorName: "Adam Jhon",
//     authorDesig: "Chief - Executive",
//     location: "Hilton, NewYork",
//     time: "10:00 am - 11:00 am",
//     title: "Embrace the world of online education",
//     link: "event-details.html",
//   },
//   {
//     id: 3,
//     img: "assets/img/event/event_img-3.png",
//     authorImg: "assets/img/event/event-author3.png",
//     authorName: "Michael Rich",
//     authorDesig: "Chief - Executive",
//     location: "147, Green Road",
//     time: "11:00 am - 12:00 pm",
//     title: "Gain insights into how parents can support",
//     link: "event-details.html",
//   },
//   // Add the rest of your events here...
// ];

// // Custom Prev Arrow
// const PrevArrow = ({ className, style, onClick }) => (
//   <button
//     className={`${className} custom-arrow prev-arrow`}
//     style={{ ...style }}
//     onClick={onClick}
//   >
//     <i className="fas fa-chevron-left"></i>
//   </button>
// );

// // Custom Next Arrow
// const NextArrow = ({ className, style, onClick }) => (
//   <button
//     className={`${className} custom-arrow next-arrow`}
//     style={{ ...style }}
//     onClick={onClick}
//   >
//     <i className="fas fa-chevron-right"></i>
//   </button>
// );

// const FeaturedEvents = () => {
//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     arrows: true,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//     responsive: [
//       {
//         breakpoint: 1200,
//         settings: { slidesToShow: 3 },
//       },
//       {
//         breakpoint: 992,
//         settings: { slidesToShow: 2 },
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };

//   return (
//     <Wrapper>
//     <section
//       className="space"
//       style={{ backgroundImage: "url('/assets/img/bg/event-bg_1.png')" }}
//     >
//       <div className="shape-mockup event-shape1 jump" data-top="0" data-left="-60px">
//         <img src="assets/img/team/team-shape_1_1.png" alt="img" />
//       </div>

//       <div className="container">
//         <div className="title-area text-center">
//           <span className="sub-title">
//             <i className="fal fa-book me-2"></i> Featured Events
//           </span>
//           <h2 className="sec-title">Our Upcoming Events</h2>
//         </div>

//         <Slider {...settings} className="event-slider-1">
//           {events.map((event) => (
//             <div key={event.id} className="event-card-slide">
//               <div className="event-card">
//                 <div className="event-card_img" data-mask-src="assets/img/event/event_img-shape.png">
//                   <img src={event.img} alt="event" />
//                 </div>
//                 <div className="event-card_content">
//                   <div className="event-author">
//                     <div className="avater">
//                       <img src={event.authorImg} alt="author" />
//                     </div>
//                     <div className="details">
//                       <span className="author-name">{event.authorName}</span>
//                       <p className="author-desig">{event.authorDesig}</p>
//                     </div>
//                   </div>
//                   <div className="event-meta">
//                     <p>
//                       <i className="fal fa-location-dot"></i> {event.location}
//                     </p>
//                     <p>
//                       <i className="fal fa-clock"></i> {event.time}
//                     </p>
//                   </div>
//                   <h3 className="event-card_title">
//                     <a href={event.link}>{event.title}</a>
//                   </h3>
//                   <div className="event-card_bottom">
//                     <a href={event.link} className="th-btn">
//                       View Event <i className="far fa-arrow-right ms-1"></i>
//                     </a>
//                   </div>
//                   <div className="event-card-shape jump">
//                     <img src="assets/img/event/event-box-shape1.png" alt="img" />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </section>
//     </Wrapper>
//   );
// };

// const Wrapper = styled.section`
// .event-card-slide {
//   padding: 0 15px; /* Gap between slides */
// }

// .event-slider-1 .slick-slide {
//   display: flex;
//   justify-content: center;
// }

// .custom-arrow {
//   background: #fff;
//   border: none;
//   border-radius: 50%;
//   width: 40px;
//   height: 40px;
//   z-index: 10;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.2);
// }

// .prev-arrow {
//   left: -20px;
// }

// .next-arrow {
//   right: -20px;
// }

// .custom-arrow i {
//   font-size: 16px;
//   color: #000;
// }

// .event-card {
//   background: #fff;
//   border-radius: 15px;
//   overflow: hidden;
//   box-shadow: 0 10px 20px rgba(0,0,0,0.1);
//   transition: transform 0.3s ease;
// }

// .event-card:hover {
//   transform: translateY(-5px);
// }

// `;

// export default FeaturedEvents;

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";

// Custom Arrow Buttons using styled-components
const ArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: #fff;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  z-index: 10;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s;
  font-size: 18px;

  &:hover {
    background: #ff6a00;
    color: #fff;
  }

  &.next {
    right: -25px;
  }

  &.prev {
    left: -25px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const NextArrow = ({ onClick }) => (
  <ArrowButton className="next" onClick={onClick}>
    <i className="fal fa-chevron-right"></i>
  </ArrowButton>
);

const PrevArrow = ({ onClick }) => (
  <ArrowButton className="prev" onClick={onClick}>
    <i className="fal fa-chevron-left"></i>
  </ArrowButton>
);

// Event Data
const events = [
  {
    id: 1,
    img: "assets/img/event/event_img-1.png",
    authorImg: "assets/img/event/event-author1.png",
    authorName: "David Smith",
    authorDesig: "Chief - Executive",
    location: "259, NewYork",
    time: "08:00 am - 10:00 am",
    title: "What Soul Can Teach Us About Web Design",
  },
  {
    id: 2,
    img: "assets/img/event/event_img-2.png",
    authorImg: "assets/img/event/event-author2.png",
    authorName: "Adam Jhon",
    authorDesig: "Chief - Executive",
    location: "Hilton, NewYork",
    time: "10:00 am - 11:00 am",
    title: "Embrace the world of online education",
  },
  {
    id: 3,
    img: "assets/img/event/event_img-3.png",
    authorImg: "assets/img/event/event-author3.png",
    authorName: "Michael Rich",
    authorDesig: "Chief - Executive",
    location: "147, Green Road",
    time: "11:00 am - 12:00 pm",
    title: "Gain insights into how parents can support",
  },
  {
    id: 4,
    img: "assets/img/event/event_img-4.png",
    authorImg: "assets/img/event/event-author4.png",
    authorName: "Anadi Juila",
    authorDesig: "Chief - Executive",
    location: "Kipling, London",
    time: "08:00 am - 10:00 am",
    title: "Exploring New Frontiers in Education",
  },
  {
    id: 5,
    img: "assets/img/event/event_img-5.png",
    authorImg: "assets/img/event/event-author1.png",
    authorName: "David Smith",
    authorDesig: "Chief - Executive",
    location: "Paris, France",
    time: "10:00 am - 11:00 am",
    title: "A Journey of Educational Excellence",
  },
];

const FeaturedEvents = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 425, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Wrapper>
      <section
        className="space featured-events"
        style={{ backgroundImage: "url('/assets/img/bg/event-bg_1.png')" }}
      >
        <div className="container">
          <div className="title-area text-center mb-5">
            <span className="sub-title">
              <i className="fal fa-book me-2"></i> Featured Events
            </span>
            <h2 className="sec-title">Our Upcoming Events</h2>
          </div>

          <Slider {...settings} className="event-slider">
            {events.map((event) => (
              <div key={event.id} className="event-slide">
                <div className="event-card">
                  <div className="event-card_img">
                    <img src={event.img} alt={event.title} />
                  </div>
                  <div className="event-card_content">
                    <div className="event-author">
                      <div className="avater">
                        <img src={event.authorImg} alt={event.authorName} />
                      </div>
                      <div className="details">
                        <span className="author-name">{event.authorName}</span>
                        <p className="author-desig">{event.authorDesig}</p>
                      </div>
                    </div>
                    <div className="event-meta">
                      <p>
                        <i className="fal fa-location-dot"></i> {event.location}
                      </p>
                      <p>
                        <i className="fal fa-clock"></i> {event.time}
                      </p>
                    </div>
                    <h3 className="event-card_title">
                      <a href="event-details.html">{event.title}</a>
                    </h3>
                    <div className="event-card_bottom">
                      <a href="event-details.html" className="th-btn">
                        View Event <i className="far fa-arrow-right ms-1"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .event-slide {
    padding: 0 15px; /* horizontal gap */
  }

  .event-slider .slick-list {
    margin: 0 -15px; /* fixes gap on edges */
  }
`;

export default FeaturedEvents;

