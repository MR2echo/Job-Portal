import React, { useState } from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";

const ViewApplicationsAction = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        className="text-gray-400 action-button cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        ...
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-42 bg-white border border-gray-300 rounded shadow-lg z-10">
          <button
            className="w-full text-left px-4 py-2.5 text-blue-500 hover:bg-gray-100 cursor-pointer"
            onClick={() => {
              // Handle Accept
              setIsOpen(false);
            }}
          >
            Accept
          </button>
          <button
            className="w-full text-left px-4 py-2.5 text-red-500 hover:bg-gray-100 cursor-pointer"
            onClick={() => {
              // Handle Reject
              setIsOpen(false);
            }}
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

const ViewApplications = () => {
  return (
    <div className="container p-6 min-w-5/6 w-full">
      <table className="min-w-5/6 w-full  shadow border border-gray-500 max-sm:text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 px-4 text-left">#</th>
            <th className="py-2 px-4 text-left">User Name</th>
            <th className="py-2 px-4 text-left max-sm:hidden">Job Title</th>
            <th className="py-2 px-4 text-left max-sm:hidden">Location</th>
            <th className="py-2 px-4 text-left">Resume</th>
            <th className="py-2 px-4 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {viewApplicationsPageData.map((Application, index) => (
            <tr key={index} className="text-gray-700">
              <td className="py-2 px-4 text-center border-b">{index + 1}</td>
              <td className="py-2 px-4 text-center border-b">
                <div className="flex items-center">
                  <img
                    className="w-10 h-10 mr-2 rounded-full max-sm:hidden"
                    src={assets.profile_img}
                    alt="Applicant"
                  />
                  <span>{Application.name}</span>
                </div>
              </td>

              <td className="py-2 px-4 text-center border-b max-sm:hidden">
                {Application.jobTitle}
              </td>
              <td className="py-2 px-4 text-center border-b max-sm:hidden">
                {Application.location}
              </td>
              <td className="py-2 px-4 border-b">
                <a
                  href=""
                  target="_blank"
                  className="bg-blue-50 text-blue-500 px-3 py-1 rounded inline-flex items-center gap-1.5"
                  rel="noopener noreferrer"
                >
                  Resume <img src={assets.resume_download_icon} alt="" />
                </a>
              </td>
              <td className="py-2 px-4 text-center border-b relative">
                <ViewApplicationsAction />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewApplications;
