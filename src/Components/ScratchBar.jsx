import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query.trim())}`);
    }
    setQuery("")
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center ">
        <input
          type="text"
          placeholder="Search your product"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-3 py-2 outline-none flex-1 border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-600 focus:border-orange-600 bg-white text-sm input input-bordered md:w-auto lg:w-80"
        />
        <button
          type="submit"
          className="flex justify-center -ml-2 h-10 w-10 items-center gap-2 px-3 py-2 rounded-br-2xl rounded-tr-2xl bg-orange-600 hover:bg-orange-700 text-white text-sm shadow"
        >
          <FaSearch />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
