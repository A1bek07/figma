import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Arti from "./components/Arti";
import Img from "./components/Img";
import Blog from "./components/Blog";
import What from "./components/What";

const App = () => {
  return (
    <div>
      <Header />
      <Arti />
      <Img />
      <Blog />
      <What />
      <Footer />
    </div>
  );
};

export default App;
