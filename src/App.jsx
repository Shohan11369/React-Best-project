import "./App.css";
import Carousel from "./components/Carousel";
import Chillsbay from "./components/Chillsbay";
import Footer from "./components/Footer";
import GALARY from "./components/GALARY";
import HeroArea from "./components/HeroArea";
import ImageSection from "./components/ImageSection";
import MyNavbar from "./components/Navbar";
import ThingsToDo from "./components/ThingsTodo";

function App() {
  return (
    <>
      <MyNavbar />
      <HeroArea />
      <ImageSection />
      <ThingsToDo />
      <Chillsbay />
      <Carousel />
      <GALARY />
      <Footer/>
    </>
  );
}

export default App;
