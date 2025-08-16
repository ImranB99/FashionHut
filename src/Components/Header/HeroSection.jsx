import React from "react";
import { Link } from "react-router";

const HeroSection = () => {
  return (
    <div
      className="hero md:mt-5 mt-10 lg:h-[500px] md:h-[300px] h-[200px]"
      style={{
        backgroundImage:
          "url(https://t3.ftcdn.net/jpg/03/20/68/66/360_F_320686681_Ur6vdYQgDC9WiijiVfxlRyQffxOgfeFz.jpg)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center lg:ml-96 md:ml-75 ">
        <div className="max-w-md">
          <h1 className="mb-5  lg:text-5xl md:text-2xl text-xl font-bold">
            Unleash the Fashionista in You
          </h1>
          <p className="mb-5 hidden md:inline-block">
            Discover the perfect blend of tradition and trend at FashionHut —
            your one-stop destination for stylish, comfortable, and affordable
            clothing. Whether you're dressing up for a special occasion or
            keeping it casual, our handpicked collections are designed to
            elevate your everyday look.
          </p>
          <p className="sm:hidden">
            Explore the latest fashion trends with FashionHut — Where Elegance
            Meets Comfort.
          </p>
          <Link to="/product" className="btn bg-orange-700 text-white mt-5 font-semibold border-0">Get Started</Link>
        </div>
      </div>
      <div>
      </div>
      <div>
      </div>
    </div>
  );
};

export default HeroSection;
