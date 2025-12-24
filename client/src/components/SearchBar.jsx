import React from "react";
import { FaSearch } from "react-icons/fa";
 
const SearchBar = () => {
  return (
    <div className="bg-white rounded-[1.3rem] appearance-none flex justify-between items-center w-[22rem] h-[2.5rem]">
      <label
        for="search..."
        class="block mb-2.5 text-sm font-medium text-heading sr-only "
      >
        Search
      </label>
      <div class="relative">
        <input
          type="search..."
          id="search"
          class="border-none h-[2.7rem] p-4 active:border-none hover:border-none outline-none"
          placeholder="Search..."
          required
        />
      </div>
      <div className="border border-none mr-3">
        <FaSearch />
      </div>
    </div>
  );
};

export default SearchBar;
