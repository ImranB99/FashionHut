import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  
  const {id, name, image, officialPrice, discountPrice, savings } = product;
  return (
    <div>
      <div>
      <Link to={`/product/${id}`} className="card bg-white lg:max-w-6xl lg:w-96 mx-auto min-h-10 mb-10  rounded-2xl shadow-md overflow-hidden  transition-transform hover:scale-110 ">
        <figure className="w-fit h-fit sm:h-96">
          <img
            className="w-96 h-50 sm:h-full"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p className="text-lg font-semibold flex gap-5">
            Price: <span>${discountPrice}</span>{" "}
            <del className="text-gray-400">${officialPrice}</del>
          </p>
          <div className="border border-gray-400"></div>
          <p className="text-lg text-green-500 font-semibold">
            Save: ${savings}
          </p>
        </div>
      </Link>
    </div>

    
    </div>
  );
};

export default ProductCard;
