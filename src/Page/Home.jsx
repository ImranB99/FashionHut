import React from "react";
import HeroSection from "../Components/Header/HeroSection";
import { Link, useLoaderData } from "react-router";
import ProductDetails from "../Components/ProductDetails";
import { RiCustomerService2Line } from "react-icons/ri";
import { GrSecure } from "react-icons/gr";
import { FaShippingFast } from "react-icons/fa";
import { HiMiniCubeTransparent } from "react-icons/hi2";
import { GiReturnArrow } from "react-icons/gi";
import HowWeWork from "../Components/HowToWork";
import { FaArrowRightLong } from "react-icons/fa6";
import ProductCard from "../Components/ProductCard";

const Home = () => {
  const products = useLoaderData();

  //category filter
  const menProducts = products.filter((p) => p.category == "Men").slice(0, 3);
  const womenProducts = products
    .filter((p) => p.category == "Women")
    .slice(0, 3);
  const kidsProducts = products.filter((p) => p.category == "Kids").slice(0, 3);
  return (
    <div className="w-11/12 mx-auto">
      <HeroSection />
      {/* Display Product */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 place-items-center gap-4 mt-10">
          <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl p-5  lg:w-[400px] md:w-[350px] sm:h-auto h-[150px]">
            <span>
              <RiCustomerService2Line size={34} />
            </span>
            <span>
              <h2 className="lg:4xl md:text-2xl">Responsive</h2>
              <p className="text-gray-500">Customer service available</p>
            </span>
          </div>

          <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl p-5 lg:w-[400px] md:w-[350px] sm:h-auto h-[150px]">
            <span>
              <GrSecure size={34} />
            </span>
            <span>
              <h2 className="lg:4xl md:text-2xl">Secure</h2>
              <p className="text-gray-500">Certified marketplace since 2017</p>
            </span>
          </div>

          <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl p-5 lg:w-[400px] md:w-[350px] sm:h-auto h-[150px]">
            <span>
              <FaShippingFast size={34} />
            </span>
            <span>
              <h2 className="lg:4xl md:text-2xl">Shipping</h2>
              <p className="text-gray-500">Free, fast and reliable worldwide</p>
            </span>
          </div>

          <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl p-5 lg:w-[400px] md:w-[350px] sm:h-auto h-[150px]">
            <span>
              <GiReturnArrow size={34} />
            </span>
            <span>
              <h2 className="lg:4xl md:text-2xl">Shipping</h2>
              <p className="text-gray-500">Hassle free return policy</p>
            </span>
          </div>
        </div>

        {/* Feature Product */}
        <div>
          <div>
            <h2 className="lg:text-7xl md:text-5xl text-3xl font-bold text-center mt-20 -mb-15">
              Featured Products
            </h2>
          </div>

          <div className="container  mx-auto mt-20 space-y-15">
            {/* Men Zone */}
            <div className="">
              <div className="flex justify-between items-center">
                <h2 className="lg:text-6xl md:text-4xl text-2xl text-orange-600 font-semibold mb-5 lg:ml-15">
                  Men's Fashion
                </h2>

                <Link
                  to="/product"
                  className="flex items-center gap-2 text-2xl font-semibold lg:mr-19"
                >
                  <div className="text-orange-600 ">See All</div>{" "}
                  <FaArrowRightLong className="text-orange-600" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center ">
                {menProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>

            {/* Women Product */}
            <div>
              <div className="flex justify-between items-center">
                <h2 className="lg:text-6xl md:text-4xl text-2xl text-orange-600 font-semibold mb-5 lg:ml-15">
                  Women's Fashion
                </h2>

                <Link
                  to="/product"
                  className="flex items-center gap-2 text-2xl font-semibold lg:mr-19"
                >
                  <div className="text-orange-600">See All</div>{" "}
                  <FaArrowRightLong className="text-orange-600" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center ">
                {womenProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>

            {/* Kid Product */}
            <div>
              <div className="flex justify-between items-center">
                <h2 className="lg:text-6xl md:text-4xl text-2xl text-orange-600 font-semibold mb-5 lg:ml-15">
                  Kid's Fashion
                </h2>

                <Link
                  to="/product"
                  className="flex items-center gap-2 text-2xl font-semibold lg:mr-19"
                >
                  <div className="text-orange-600">See All</div>{" "}
                  <FaArrowRightLong className="text-orange-600" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
                {kidsProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <HowWeWork />
      </section>
    </div>
  );
};

export default Home;
