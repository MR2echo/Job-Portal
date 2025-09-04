import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="border border-gray-200 shadow-lg rounded-lg p-4">
      <div className="mb-2.5">
        <img src={assets.company_icon} alt="" />
        <h3 className="font-medium text-lg my-2">{job.title}</h3>
        <div className="flex items-center gap-1">
          <span className="font-meduim text-xs  bg-[#8BC3FF] py-0.5 px-1.5 rounded-md">
            {job.location}
          </span>
          <span className="font-meduim text-xs bg-[#FFBABA] py-0.5 px-2.5 rounded-md">
            {job.level}
          </span>
        </div>
        <p
          className="font-meduim text-xs py-5"
          dangerouslySetInnerHTML={{ __html: job.description.slice(0, 130) }}
        ></p>
        <div className="flex items-center gap-4 text-sm">
          <button
            onClick={() => navigate(`/apply-job/${job._id}`)}
            className="bg-blue-500 text-white font-medium rounded-full px-4 sm:px-4 py-2.5 cursor-pointer"
          >
            Apply now
          </button>
          <button
            onClick={() => navigate(`/job-details/${job._id}`)}
            className="bg-white text-gray-400 font-medium  border border-gray-300 shadow rounded-full px-4 sm:px-4 py-2.5 cursor-pointer"
          >
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
