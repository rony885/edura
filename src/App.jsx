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
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="App">
      <BrowserRouter>
        {/* <Loader/> */}
        <Sidemenu />
        <PopupSearchBox />
        <MobileMenu closeMenu={closeMenu} menuOpen={menuOpen} />
        <Header toggleMenu={toggleMenu} />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
        <ScrollTop />
      </BrowserRouter>
    </div>
  );
}

export default App;
