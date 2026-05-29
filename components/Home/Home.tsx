import React from "react";
import Hero from "./Hero";
import RecentImages from "./Recent/RecentImages";
import About from "./About/About";
import Prices from "./Prices/Prices";

const Home = () => {
  return (
    <>
      <Hero />
      <RecentImages />
      <About/>
      <Prices/>
    </>
  );
};

export default Home;
