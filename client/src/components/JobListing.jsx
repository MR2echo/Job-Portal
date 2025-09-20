import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter, jobs } =
    useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);

  const [filterJobs, setFilterJobs] = useState(jobs);

  const handleCategoryChange = (category) => {
    setSelectedCategory((prev) => {
      if (prev.includes(category)) {
        return prev.filter((cat) => cat !== category);
      }
      return [...prev, category];
    });
  };

  const handleLocationChange = (location) => {
    setSelectedLocation((prev) => {
      if (prev.includes(location)) {
        return prev.filter((loc) => loc !== location);
      }
      return [...prev, location];
    });
  };

  useEffect(() => {
    const filtered = jobs.filter((job) => {
      const matchesCategory =
        selectedCategory.length === 0 ||
        selectedCategory.includes(job.category);
      const matchesLocation =
        selectedLocation.length === 0 ||
        selectedLocation.includes(job.location);
      const matchesTitle =
        searchFilter.title === "" ||
        job.title.toLowerCase().includes(searchFilter.title.toLowerCase());
      const matchesLocationFilter =
        searchFilter.location === "" ||
        job.location
          .toLowerCase()
          .includes(searchFilter.location.toLowerCase());

      return matchesCategory && matchesLocation && matchesTitle && matchesLocationFilter;
    });
    setFilterJobs(filtered);
    setCurrentPage(1);
  }, [selectedCategory, selectedLocation, jobs, searchFilter]);

  return (
    <div className="container 2xl:px-20 mx-auto  py-6 my-10 flex flex-col lg:flex-row max-lg:space-y-8 rounded-lg shadow border border-gray-200 gap-6">
      {/* Sidebar */}

      <div className="w-full lg:w-1/4 bg-white mx-4">
        {/* Search Filter from Hero Component */}
        {isSearched &&
        (searchFilter.title !== "" || searchFilter.location !== "") ? (
          <div>
            <p className="font-medium text-lg mb-4">Search Results for:</p>
            <div className="flex  gap-2 mb-6 text-gray-600">
              {searchFilter.title !== "" && (
                <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-300 px-4 py-1.5 rounded">
                  {searchFilter.title}{" "}
                  <img
                    onClick={(e) =>
                      setSearchFilter({ ...searchFilter, title: "" })
                    }
                    className="cursor-pointer"
                    src={assets.cross_icon}
                    alt=""
                  />{" "}
                </span>
              )}
              {searchFilter.location !== "" && (
                <span className="inline-flex items-center gap-2 bg-red-50 px-4 py-1.5 rounded">
                  {searchFilter.location}{" "}
                  <img
                    onClick={(e) =>
                      setSearchFilter({ ...searchFilter, location: "" })
                    }
                    className="cursor-pointer"
                    src={assets.cross_icon}
                    alt=""
                  />{" "}
                </span>
              )}
            </div>
          </div>
        ) : null}

        <button
          onClick={(e) => setShowFilter((prev) => !prev)}
          className="px-6 py-1.5 rounded border border-gray-400 lg:hidden mb-6 flex items-center"
        >
          {showFilter ? "Close" : "Filters"}
        </button>

        {/* Category Filter */}
        <div
          className={
            showFilter
              ? ""
              : "max-lg:hidden border border-gray-200 rounded-lg p-4 mb-14"
          }
        >
          <h4 className="font-medium text-lg py-4">Search by Category:</h4>
          <ul className="space-y-4 text-gray-600">
            {JobCategories.map((category, index) => (
              <li key={index} className="flex items-center gap-2">
                <input
                  className="scale-120"
                  type="checkbox"
                  checked={selectedCategory.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <label htmlFor={`category-${index}`}>{category}</label>
              </li>
            ))}
          </ul>
        </div>

        {/* Location Filter */}
        <div
          className={
            showFilter
              ? ""
              : "max-lg:hidden border border-gray-200 rounded-lg p-4 mb-6"
          }
        >
          <h4 className="font-medium text-lg py-4">Search by Location:</h4>
          <ul className="space-y-4 text-gray-600">
            {JobLocations.map((location, index) => (
              <li key={index} className="flex items-center gap-2">
                <input
                  className="scale-120"
                  type="checkbox"
                  checked={selectedLocation.includes(location)}
                  onChange={() => handleLocationChange(location)}
                />
                <label htmlFor={`location-${index}`}>{location}</label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Job Listings */}
      <section className="rounded-lg p-4 w-full lg:w-3/4 mx-3 bg-white">
        <h3 className="font-medium text-lg py-4" id="job-listings">
          Job Listings:
        </h3>
        <p className="mb-8">Get your desired job from top companies</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filterJobs
            .slice((currentPage - 1) * 6, currentPage * 6)
            .map((job) => (
              <JobCard key={job._id || job.id } job={job} />
            ))}
        </div>

        {/* Pagination */}

        {filterJobs.length > 0 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <a href="#job-listings" className="text-gray-600">
              <img
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                src={assets.left_arrow_icon}
                alt="Previous"
              />
            </a>
            {Array.from(
              { length: Math.ceil(filterJobs.length / 6) },
              (_, index) => (
                <a
                  key={index}
                  href="#job-listings"
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md text-gray-600 ${
                    currentPage === index + 1
                      ? "bg-blue-100 text-blue-500"
                      : "text-gray-500"
                  }`}
                >
                  {index + 1}
                </a>
              )
            )}
            <a href="#job-listings" className="text-gray-600">
              <img
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, Math.ceil(filterJobs.length / 6))
                  )
                }
                src={assets.right_arrow_icon}
                alt="Next"
              />
            </a>
          </div>
        )}
      </section>
    </div>
  );
};

export default JobListing;
