import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { assets, jobsApplied } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";

const Application = () => {
  const [isEdit, setsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  return (
    <>
      <Navbar />
      <div className="container 2xl:px-20 py-10 px-4 min-h-[65vh] mx-auto">
        <h2 className="text-xl font-semibold">Your Resume</h2>
        <div className="flex gap-2 mb-6 mt-4">
          {isEdit ? (
            <>
              <label
                htmlFor="resumeUpload"
                className="flex items-center cursor-pointer"
              >
                <p className="bg-blue-100 text-blue-500 px-4 py-2 rounded-md mr-2.5">
                  Select Resume
                </p>
                <input
                  id="resumeUpload"
                  onChange={(e) => setResume(e.target.files[0])}
                  type="file"
                  hidden
                  accept="application/pdf"
                />
                <img src={assets.profile_upload_icon} alt="" />
              </label>
              <button
                onClick={(e) => setsEdit(false)}
                className="bg-green-100 text-green-500 px-4 py-2 rounded-md"
              >
                Save
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <a
                href=""
                className="bg-blue-100 text-blue-600 px-4 py-2 rounded-md"
              >
                Resume
              </a>
              <button
                onClick={() => setsEdit(true)}
                className="border border-gray-600 text-black px-4 py-2 rounded-md"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        <h2 className="text-xl font-medium mb-4">Job Applied</h2>
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 shadow-lg rounded-2xl">
          <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
            <tr className="">
              <th className="px-6 py-3 bg-gray-50 dark:bg-gray-800">Company</th>
              <th className="px-6 py-3">Job Title</th>
              <th className="px-6 py-3 bg-gray-50 dark:bg-gray-800">
                Location
              </th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 bg-gray-50 dark:bg-gray-800">Status</th>
            </tr>
          </thead>
          <tbody>
            {jobsApplied.map((job, index) =>
              true ? (
                <tr
                  key={index}
                  className="border-b border-gray-200 dark:border-gray-700"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800 flex items-center gap-2">
                    <img src={job.logo} alt="" />
                    {job.company}
                  </td>
                  <td className="px-6 py-4">{job.title}</td>
                  <td className="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                    {job.location}
                  </td>
                  <td className="px-6 py-4">{moment(job.date).format("ll")}</td>
                  <td className="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                    <span
                      className={`${
                        job.status === "Accepted"
                          ? "text-green-500 border rounded-md"
                          : job.status === "Rejected"
                          ? "text-red-500 border rounded-md"
                          : "text-yellow-500 border rounded-md"
                      } px-4 py-1.5`}
                    >
                      {job.status}
                    </span>
                  </td>
                </tr>
              ) : null
            )}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
};

export default Application;
