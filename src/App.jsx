// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./App.css";
// import Loader from "./components/Loader";
// import Sidemenu from "./components/Sidemenu/Sidemenu";
// import PopupSearchBox from "./components/PopupSearchBox";
// import MobileMenu from "./components/MobileMenu/MobileMenu";
// import Header from "./components/Header/Header";
// import Home from "./pages/Home/Home";
// import Footer from "./components/Footer";
// import ScrollTop from "./components/ScrollTop";
// import { useEffect, useState } from "react";
// import NotFound from "./components/NotFound";
// import Contact from "./pages/Contact/Contact";
// import About from "./pages/About/About";
// import Courses from "./pages/Courses/Courses";
// import CourseDetails from "./pages/CourseDetails/CourseDetails";

// function App() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   const toggleMenu = () => {
//     setMenuOpen(!menuOpen);
//   };

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="">
//       <BrowserRouter>
//         {isLoading ? (
//           <Loader />
//         ) : (
//           <>
//             <Sidemenu />
//             <PopupSearchBox />
//             <MobileMenu closeMenu={closeMenu} menuOpen={menuOpen} />
//             <Header toggleMenu={toggleMenu} />
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/courses" element={<Courses />} />
//               <Route path="/course-details" element={<CourseDetails />} />
//               <Route path="/contact" element={<Contact />} />
//               <Route path="*" element={<NotFound />} />
//             </Routes>
//             <Footer />
//             <ScrollTop />
//           </>
//         )}
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Loader from "./components/Loader";
import Sidemenu from "./components/Sidemenu/Sidemenu";
import PopupSearchBox from "./components/PopupSearchBox";
import MobileMenu from "./components/MobileMenu/MobileMenu";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import { useEffect, useState } from "react";
import NotFound from "./components/NotFound";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";
import Courses from "./pages/Courses/Courses";
import CourseDetails from "./pages/CourseDetails/CourseDetails";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loader />; // ✅ Loader only
  }

  return (
    <BrowserRouter>
      <Sidemenu />
      <PopupSearchBox />
      <MobileMenu closeMenu={closeMenu} menuOpen={menuOpen} />
      <Header toggleMenu={toggleMenu} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ScrollTop />
    </BrowserRouter>
  );
}

export default App;

