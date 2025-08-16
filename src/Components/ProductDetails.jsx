import React, { useEffect, useState } from "react";
import { FaCartArrowDown } from "react-icons/fa";
import { IoIosStarHalf } from "react-icons/io";
import { Link, useLoaderData, useParams } from "react-router-dom";

const ProductDetails = ({ product }) => {
  const data = useLoaderData();
  const { id } = useParams();
  const [products, setProduct] = useState({});

  useEffect(() => {
    const found = data.find((item) => String(item.id) === String(id));
    setProduct(found);
  }, [data, id]);

  const {
    name,
    image,
    officialPrice,
    discountPrice,
    savings,
    brand,
    category,
  } = products;

  console.log(product);
  return (
    <div>
      {/* <div className="card card-side bg-base-100 shadow-sm w-11/12 lg:w-6/12  mx-auto mt-6">
        <figure className="">
          <img
          className="h-full"
            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
            alt="Movie"
          />
        </figure>
        <div className="card-body ">
          <h2 className="card-title">{name}</h2>
          <div className="border border-gray-300"></div>
         <p><span className="md:text-4xl text-2xl text-orange-600">${discountPrice}</span> <del className="text-lg ml-2 text-gray-500">${officialPrice}</del></p>
          <div className="mb-15">
            <p>Brand: {brand}</p>
            <p>Category: {category}</p>
            <p>Delivery: Worldwide</p>
          </div>
        
          <div className="card-actions justify-end">
            <button className="btn bg-orange-600 text-white">Buy Now</button>
          </div>
        </div>
      </div> */}
      <div>
        {/* Banner section */}
        <div className=" py-6 px-4 rounded-lg text-center mb-6">
          <h2 className="text-2xl lg:6xl font-semibold text-orange-700">
            Explore premium quality products
          </h2>
          <p className="text-sm text-gray-600 mb-2">
            Fast delivery, secure payment & easy returns
          </p>
          <div className="bg-orange-100 text-yellow-800 font-medium text-sm px-4 py-2 rounded inline-block">
            🎉 Limited Time Offer: 15% Off Today!
          </div>
        </div>

        <div className="max-w-full lg:w-7/12 w-11/12 mx-auto p-4 shadow-md bg-base-200  dark:bg-gray-50 dark:text-gray-800 mt-10">
          <div className="space-y-4 md:grid grid-cols-12 gap-4 ">
            <div className="space-y-2 col-span-5 pt-3 pl-2">
              <img
                src={image}
                alt=""
                className="block object-cover object-center w-full rounded-md h-full dark:bg-gray-500"
              />
            </div>
            <div className="space-y-4 col-span-7">
              <h3 className="text-xl lg:text-4xl font-semibold dark:text-violet-600">
                {name}
              </h3>

              <div className="border border-gray-300"></div>
              <p className="">
                <span className="md:text-4xl text-2xl text-orange-600 font-bold">
                  ${discountPrice}
                </span>{" "}
                <del className="text-lg ml-2 text-gray-500">
                  ${officialPrice}
                </del>
              </p>
              <div className="mb-15 text-2xl space-y-2">
                <p>
                  Brand: <span className="text-gray-500">{brand}</span>
                </p>
                <p>
                  Category: <span className="text-gray-500">{category}</span>{" "}
                </p>
                <p>
                  Delivery: <span className="text-gray-500">Worldwide</span>{" "}
                </p>
                <div className="flex gap-3">
                  <p>Rating:</p>
                  <span className="flex gap-1 items-center">
                    <IoIosStarHalf className="text-orange-600" />
                    <IoIosStarHalf className="text-orange-600" />
                    <IoIosStarHalf className="text-orange-600" />
                  </span>
                </div>
                <p className=" text-green-500 font-semibold">
                  Limited-Time Savings: ${savings}
                </p>
              </div>
              <div className="flex items-center gap-4 justify-end">
                <Link to="/orderDetails" className="btn bg-orange-600 text-white">
                  Buy Now
                </Link>

                <button>
                  <FaCartArrowDown size={34} className="text-orange-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <section className="w-11/12 lg:w-9/12 mx-auto">
          <div className="border border-orange-200 mt-10  "></div>
          <div className="p-4 rounded-md pb-10">
            <h3 className="text-lg lg:text-4xl font-semibold mb-2">
              Delivery & Returns
            </h3>
            <ul className="list-disc pl-5 text-sm lg:text-2xl text-gray-700 space-y-1">
              <li>Delivery within 3-5 business days</li>
              <li>7-day easy return policy</li>
              <li>1-year manufacturer warranty</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetails;
