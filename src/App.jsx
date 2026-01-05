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

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {/* <Loader/> */}
        <Sidemenu />
        <PopupSearchBox />
        <MobileMenu />
        <Header />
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
