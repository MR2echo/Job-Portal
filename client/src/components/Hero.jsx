import React, { useContext, useRef } from "react";
import { assets } from "../assets/assets.js";
import { AppContext } from "../context/AppContext.jsx";

const Hero = () => {
  const { setSearchFilter, searchFilter, isSearching, setIsSearching } =
    useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearching(true);
    // console.log({
    //    title: titleRef.current.value,
    //    location: locationRef.current.value,
    // });
  };

  return (
    <div className="hero container mx-auto 2xl:px-20 my-10">
      <div className="bg-gradient-to-r from-[#4F0487] to-[#130121] text-white text-center mx-2 py-20  rounded-lg">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-4">
          Over 10,000+ jobs to apply
        </h2>
        <p className="mb-8 px-5 max-w-2xl mx-auto text-sm font-light">
          Your Next Big Career Move Starts Right Here - Explore the Best Job
          Opportunities and Take the First Step Toward Your Future!
        </p>

        <div className="bg-white text-gray-800 flex items-center justify-between max-w-4xl mx-auto rounded-full p-2 gap-2 max-sm:flex-col max-sm:gap-4 max-sm:mx-2.5 max-sm:rounded-lg">
          <div className="flex items-center  gap-1 border-r pr-2 max-sm:border-r-0 max-sm:pr-0 w-full">
            <img
              className="h-4 sm:h-4"
              src={assets.search_icon}
              alt="search_icon"
            />
            <input
              type="text"
              name="search"
              id="search"
              placeholder="Search for jobs"
              className="max-sm:text-xs p-2 rounded outline-none w-full"
              ref={titleRef}
            />
          </div>
          <div className="flex items-center gap-1 w-full">
            <img
              className="h-4 sm:h-4"
              src={assets.location_icon}
              alt="location_icon"
            />
            <input
              type="text"
              name="location"
              id="location"
              placeholder="Location"
              className="max-sm:text-xs p-2 rounded outline-none w-full"
              ref={locationRef}
            />
          </div>
          <button
            onClick={onSearch}
            className="bg-blue-500 text-white p-2 cursor-pointer rounded-full w-[450px] max-sm:w-[240px]"
          >
            Search
          </button>
        </div>
      </div>

      <div className="mx-2 py-6 my-10 rounded-lg shadow border border-gray-200">
        <div className="flex items-center justify-around gap-4 flex-wrap">
          <p className="font-medium text-xs">Trusted by:</p>
          <img
            className="h-6"
            src={assets.microsoft_logo}
            alt="Trusted Companies"
          />
          <img
            className="h-6"
            src={assets.walmart_logo}
            alt="Trusted Companies"
          />
          <img
            className="h-6"
            src={assets.accenture_logo}
            alt="Trusted Companies"
          />
          <img
            className="h-6"
            src={assets.samsung_logo}
            alt="Trusted Companies"
          />
          <img
            className="h-6"
            src={assets.amazon_logo}
            alt="Trusted Companies"
          />
          <img
            className="h-6"
            src={assets.adobe_logo}
            alt="Trusted Companies"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
