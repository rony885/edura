// import React from 'react'

// const TrustedPartners = () => {
//   return (

//     <div class="space-top">
//       <div class="container">
//         <div class="row align-items-center">
//           <div class="col-lg-6">
//             <div class="title-area mb-lg-0 text-lg-start text-center">
//               <span class="sub-title"
//                 ><i class="fal fa-book me-2"></i> Our Trusted Partners</span
//               >
//               <h2 class="sec-title mb-0">
//                 We Have More Than
//                 <span class="text-theme"
//                   ><span class="counter-number">4263</span>+</span
//                 >
//                 Global Partners
//               </h2>
//             </div>
//           </div>
//           <div class="col-lg-6">
//             <div class="client-wrap text-lg-end text-center">
//               <div class="row gy-40">
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_1.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_2.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_3.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_4.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_5.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_6.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_7.png" alt="img"
//                   /></Link>
//                 </div>
//                 <div class="col-3">
//                   <Link to="/blog" class="client-thumb"
//                     ><img src="assets/img/client/cilent_1_8.png" alt="img"
//                   /></Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default TrustedPartners

import React from "react";
import { Link } from "react-router-dom";

const clients = [
  "assets/img/client/cilent_1_1.png",
  "assets/img/client/cilent_1_2.png",
  "assets/img/client/cilent_1_3.png",
  "assets/img/client/cilent_1_4.png",
  "assets/img/client/cilent_1_5.png",
  "assets/img/client/cilent_1_6.png",
  "assets/img/client/cilent_1_7.png",
  "assets/img/client/cilent_1_8.png",
];

const TrustedPartners = () => {
  return (
    <>
      {/* Trusted Partners Section */}
      <div className="space-top">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="title-area mb-lg-0 text-lg-start text-center">
                <span className="sub-title">
                  <i className="fal fa-book me-2"></i> Our Trusted Partners
                </span>
                <h2 className="sec-title mb-0">
                  We Have More Than{" "}
                  <span className="text-theme">
                    <span className="counter-number">4263</span>+
                  </span>{" "}
                  Global Partners
                </h2>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="client-wrap text-lg-end text-center">
                <div className="row gy-40">
                  {clients.map((img, index) => (
                    <div className="col-3" key={index}>
                      <Link to="/blog" className="client-thumb">
                        <img src={img} alt={`Client ${index + 1}`} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="cta-area-3 space-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-30 mb-lg-0">
              <div
                className="cta-card"
                style={{
                  backgroundImage: "url('/assets/img/bg/cta-bg_3_1.png')",
                }}
              >
                <div className="title-area mb-40">
                  <span className="sub-title text-white">
                    <i className="fal fa-book me-2"></i> Popular Courses
                  </span>
                  <h4 className="sec-title text-white">
                    Get The Best Courses & <br />
                    Upgrade Your Skills
                  </h4>
                </div>
                <Link to="/contact" className="th-btn style8">
                  Join With Us <i className="fas fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="cta-card"
                style={{
                  backgroundImage: "url('/assets/img/bg/cta-bg_3_2.png')",
                }}
              >
                <div className="title-area mb-40">
                  <span className="sub-title text-white">
                    <i className="fal fa-book me-2"></i> Popular Courses
                  </span>
                  <h4 className="sec-title text-white">
                    Engaging Courses for <br />
                    Intellectual Exploration
                  </h4>
                </div>
                <Link to="/contact" className="th-btn style8">
                  Join With Us <i className="fas fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TrustedPartners;
