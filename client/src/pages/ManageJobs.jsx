import React from "react";
import { assets, manageJobsData } from "../assets/assets";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const ManageJobs = () => {
  const navigate = useNavigate();

  return (
    <div className="container p-6 min-w-5/4 w-full">
      <div className="overflow-x-auto">
        <table className="min-w-5/6 w-full  shadow border border-gray-500 max-sm:text-sm">
          <thead className="border-b">
            <tr className="border-b">
              <th className="py-2 px-4 text-left max-sm:hidden">#</th>
              <th className="py-2 px-4 text-left">Job Title</th>
              <th className="py-2 px-4 text-left max-sm:hidden">Date</th>
              <th className="py-2 px-4 text-left max-sm:hidden">Location</th>
              <th className="py-2 px-4 text-left">Application</th>
              <th className="py-2 px-4 text-left">Visible</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {manageJobsData.map((manage, index) => {
              return (
                <tr className="text-gray-700" key={index}>
                  <td className="py-2 px-4 text-center border-b max-sm:hidden">
                    {index + 1}
                  </td>
                  <td className="py-2 px-4 text-left border-b">
                    {manage.title}
                  </td>
                  <td className="py-2 px-4 text-left border-b max-sm:hidden">
                    {moment(manage.date).format("DD MMM, YYYY")}
                  </td>
                  <td className="py-2 px-4 text-left border-b max-sm:hidden">
                    {manage.location}
                  </td>
                  <td className="py-2 px-4 text-center border-b">
                    {manage.applicants}
                  </td>
                  <td className="py-2 px-4 text-center border-b">
                    <input type="checkbox" className="scale-125" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={() => navigate("/dashboard/add-job")}
          className="bg-black text-white py-2 px-4 rounded flex items-center gap-2 cursor-pointer"
        >
          Add New Job
          <img className="h-6" src={assets.profile_upload_icon} alt="" />
        </button>
      </div>
    </div>
  );
};

export default ManageJobs;
