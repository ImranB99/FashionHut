import React from "react";
import { useLoaderData } from "react-router";
import ProductCard from "../Components/ProductCard";
import ScratchBar from "../Components/ScratchBar";
import { RiCustomerService2Line } from "react-icons/ri";
import { GrSecure } from "react-icons/gr";
import { FaShippingFast } from "react-icons/fa";
import { GiReturnArrow } from "react-icons/gi";

const Product = () => {
  const data = useLoaderData();
  console.log(data);
  const products = useLoaderData();
  const men = products.filter((p) => p.category === "Men");
  const women = products.filter((p) => p.category === "Women");
  const kids = products.filter((p) => p.category === "Kids");
  return (
    <div>
      <div>
        <div className="flex flex-col items-center">
          <h1 className="sm:text-2xl font-bold mb-4 text-center text-orange-600 lg:text-4xl w-11/12 mx-auto pt-5">
            Browse through all our categories <br /> & Discover Fashion You'll
            Love at amazing prices.
          </h1>
          <div className="">
            <ScratchBar />
          </div>
        </div>
        <div>
          <div className="mt-10 w-11/12 mx-auto">
            <div className="flex justify-between items-center mb-5 mx-7">
              <h2 className="lg:text-4xl md:text-3xl text-xl  mt-6 mb-2 text-center text-gray-500">
                Trending Now:
                <span className="font-semibold ml-2 text-orange-600">
                  Men's Collection{" "}
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 place-items-center">
              {men.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="border border-gray-400 border-dashed "></div>
            <div className="flex justify-between items-center mb-5 mt-10 mx-7">
              <h2 className="lg:text-4xl md:text-3xl text-xl  mt-6 mb-2 text-gray-500">
                New Arrivals:
                <span className="font-semibold ml-2 text-orange-600">
                  Women's Style Collection
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 place-items-center">
              {women.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="border border-gray-400 border-dashed "></div>
            <div className="flex justify-between items-center mb-5 mt-10 mx-7">
              <h2 className="lg:text-4xl md:text-3xl text-xl mt-6 mb-2 text-gray-500">
                Playful & Comfy:
                <span className="font-semibold ml-2 text-orange-600">
                  Kid's Collection{" "}
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 place-items-center">
              {kids.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="pb-10">
          <div className="w-11/12 mx-auto  space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 place-items-center gap-4 mt-10">
              <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl  lg:w-[400px] md:w-[350px] p-5 sm:h-auto h-[150px]">
                <span>
                  <RiCustomerService2Line size={34} />
                </span>
                <span>
                  <h2 className="lg:4xl md:text-2xl">Responsive</h2>
                  <p className="text-gray-500">Customer service available</p>
                </span>
              </div>

              <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl  lg:w-[400px] md:w-[350px] p-5 sm:h-auto h-[150px]">
                <span>
                  <GrSecure size={34} />
                </span>
                <span>
                  <h2 className="lg:4xl md:text-2xl">Secure</h2>
                  <p className="text-gray-500">
                    Certified marketplace since 2017
                  </p>
                </span>
              </div>

              <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl  lg:w-[400px] md:w-[350px] p-5 sm:h-auto h-[150px]">
                <span>
                  <FaShippingFast size={34} />
                </span>
                <span>
                  <h2 className="lg:4xl md:text-2xl">Shipping</h2>
                  <p className="text-gray-500">
                    Free, fast and reliable worldwide
                  </p>
                </span>
              </div>

              <div className="flex items-center gap-4 shadow-md bg-white text-black rounded-4xl  lg:w-[400px] md:w-[350px] p-5 sm:h-auto h-[150px]">
                <span>
                  <GiReturnArrow size={34} />
                </span>
                <span>
                  <h2 className="lg:4xl md:text-2xl">Shipping</h2>
                  <p className="text-gray-500">Hassle free return policy</p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
