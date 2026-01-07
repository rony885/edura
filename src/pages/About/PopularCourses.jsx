// import React from "react";

// const PopularCourses = () => {
//   return (
//     <section class="cta-area-3">
//       <div class="container">
//         <div class="row">
//           <div class="col-lg-6 mb-30 mb-lg-0">
//             <div class="cta-card" data-bg-src="assets/img/bg/cta-bg_3_1.png">
//               <div class="title-area mb-40">
//                 <span class="sub-title text-white">
//                   <i class="fal fa-book me-2"></i>Popular Courses
//                 </span>
//                 <h4 class="sec-title text-white">
//                   Get The Best Courses &<br />
//                   Upgrade Your Skills
//                 </h4>
//               </div>
//               <a href="contact.html" class="th-btn style8">
//                 Join With Us<i class="fas fa-arrow-right ms-2"></i>
//               </a>
//             </div>
//           </div>
//           <div class="col-lg-6">
//             <div class="cta-card" data-bg-src="assets/img/bg/cta-bg_3_2.png">
//               <div class="title-area mb-40">
//                 <span class="sub-title text-white">
//                   <i class="fal fa-book me-2"></i>Popular Courses
//                 </span>
//                 <h4 class="sec-title text-white">
//                   Engaging Courses for
//                   <br />
//                   Intellectual Exploration
//                 </h4>
//               </div>
//               <a href="contact.html" class="th-btn style8">
//                 Join With Us<i class="fas fa-arrow-right ms-2"></i>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PopularCourses;


import React from "react";
import { Link } from "react-router-dom"; // optional if you want SPA links

const PopularCourses = () => {
  return (
    <section className="cta-area-3">
      <div className="container">
        <div className="row">
          {/* Card 1 */}
          <div className="col-lg-6 mb-30 mb-lg-0">
            <div
              className="cta-card"
              style={{
                backgroundImage: "url('/assets/img/bg/cta-bg_3_1.png')",
              }}
            >
              <div className="title-area mb-40">
                <span className="sub-title text-white">
                  <i className="fal fa-book me-2"></i>Popular Courses
                </span>
                <h4 className="sec-title text-white">
                  Get The Best Courses &<br />
                  Upgrade Your Skills
                </h4>
              </div>
              <Link to="/contact" className="th-btn style8">
                Join With Us<i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-6">
            <div
              className="cta-card"
              style={{
                backgroundImage: "url('/assets/img/bg/cta-bg_3_2.png')",
              }}
            >
              <div className="title-area mb-40">
                <span className="sub-title text-white">
                  <i className="fal fa-book me-2"></i>Popular Courses
                </span>
                <h4 className="sec-title text-white">
                  Engaging Courses for
                  <br />
                  Intellectual Exploration
                </h4>
              </div>
              <Link to="/contact" className="th-btn style8">
                Join With Us<i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
