// import React from 'react'

// const Counter = () => {
//   return (
//     <div class="counter-area-2" data-bg-src="assets/img/bg/counter-bg_1.png">
//       <div class="container">
//         <div class="row justify-content-between">
//           <div class="col-sm-6 col-xl-3 counter-card-wrap">
//             <div class="counter-card">
//               <h2 class="counter-card_number">
//                 <span class="counter-number">3.9</span>k<span class="fw-normal"
//                   >+</span
//                 >
//               </h2>
//               <p class="counter-card_text">
//                 <strong>Successfully</strong> Trained
//               </p>
//             </div>
//           </div>
//           <div class="col-sm-6 col-xl-3 counter-card-wrap">
//             <div class="counter-card">
//               <h2 class="counter-card_number">
//                 <span class="counter-number">15.8</span>k<span class="fw-normal"
//                   >+</span
//                 >
//               </h2>
//               <p class="counter-card_text">
//                 <strong>Classes</strong> Completed
//               </p>
//             </div>
//           </div>
//           <div class="col-sm-6 col-xl-3 counter-card-wrap">
//             <div class="counter-card">
//               <h2 class="counter-card_number">
//                 <span class="counter-number">97.5</span>k<span class="fw-normal"
//                   >+</span
//                 >
//               </h2>
//               <p class="counter-card_text">
//                 <strong>Satisfaction</strong> Rate
//               </p>
//             </div>
//           </div>
//           <div class="col-sm-6 col-xl-3 counter-card-wrap">
//             <div class="counter-card">
//               <h2 class="counter-card_number">
//                 <span class="counter-number">100.2</span>k<span
//                   class="fw-normal"
//                   >+</span
//                 >
//               </h2>
//               <p class="counter-card_text">
//                 <strong>Students</strong> Community
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Counter.jsx

import React from "react";

const Counter = () => {
  // Counter data array
  const counters = [
    { number: "3.9", suffix: "k+", text: "Successfully Trained" },
    { number: "15.8", suffix: "k+", text: "Classes Completed" },
    { number: "97.5", suffix: "k+", text: "Satisfaction Rate" },
    { number: "100.2", suffix: "k+", text: "Students Community" },
  ];

  return (
    <div
      className="counter-area-2"
      style={{ backgroundImage: "url('/assets/img/bg/counter-bg_1.png')" }}
    >
      <div className="container">
        <div className="row justify-content-between">
          {counters.map((counter, index) => (
            <div className="col-sm-6 col-xl-3 counter-card-wrap" key={index}>
              <div className="counter-card">
                <h2 className="counter-card_number">
                  <span className="counter-number">{counter.number}</span>
                  <span className="fw-normal">{counter.suffix}</span>
                </h2>
                <p className="counter-card_text">
                  <strong>{counter.text.split(" ")[0]}</strong>{" "}
                  {counter.text.split(" ").slice(1).join(" ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Counter;
