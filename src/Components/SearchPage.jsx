import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const SearchResult = () => {
  const location = useLocation();
  const query =
    new URLSearchParams(location.search).get("query")?.toLowerCase() || "";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) =>
          item.name.toLowerCase().includes(query)
        );
        setProducts(filtered);
      });
  }, [query]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Search Results for "{query}"</h2>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            // <div key={product.id} className="border p-4 rounded">
            //   <img
            //     src={product.image}
            //     alt={product.name}
            //     className="w-full h-40 object-cover mb-2"
            //   />
            //   <h3 className="text-lg font-semibold">{product.name}</h3>
            //   <p className="text-gray-600">
            //     <span className="line-through mr-2">৳{product.officialPrice}</span>
            //     <span className="text-red-500 font-bold">৳{product.discountPrice}</span>
            //   </p>
            //   <p className="text-sm text-gray-500">Brand: {product.brand}</p>
            // </div>
            <Link
              to={`/product/${product.id}`}
              className="card bg-white lg:max-w-6xl lg:w-96 mx-auto min-h-10 mb-10  rounded-2xl shadow-md overflow-hidden  transition-transform hover:scale-110 "
            >
              <figure className="w-fit h-fit sm:h-96">
                <img className="w-96 h-50 sm:h-full" src={product.image} alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p className="text-lg font-semibold flex gap-5">
                  Price: <span>${product.discountPrice}</span>{" "}
                  <del className="text-gray-400">${product.officialPrice}</del>
                </p>
                <div className="border border-gray-400"></div>
                <p className="text-lg text-green-500 font-semibold">
                  Save: ${product.savings}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResult;
