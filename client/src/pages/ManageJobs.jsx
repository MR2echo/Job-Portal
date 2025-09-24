import axios from "axios";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const ManageJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const { backendUrl, companyToken } = useContext(AppContext);

  // ✅ Function: fetch jobs posted by company
  const fetchCompanyJobApplications = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/company/list-job",
        { headers: { Authorization: `Bearer ${companyToken}` } }
      );

      if (data.success) {
        setJobs(data.jobsData.reverse());
        toast.success("Job applications fetched successfully.");
        console.log("Fetched Job Applications:", data.jobsData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("An error occurred while fetching job applications.");
      console.error("Error fetching job applications:", error);
    }
  };

  // Function to change job visibility

  const changeJobVisibility = async (_id) => {
     try {

      const { data } = await axios.post(
        backendUrl + "/api/company/change-visiblity",
        { id: _id },
        { headers: { Authorization: `Bearer ${companyToken}` } }
      );
      if (data.success) {
        toast.success("Job visibility changed successfully.");
        fetchCompanyJobApplications();
        console.log("Changed Job Visibility:", data.job);
      } else {
        toast.error(data.message);
      }

     } catch (error) {
      toast.error("An error occurred while changing job visibility.");
      console.error("Error changing job visibility:", error);
     }
  }


  // ✅ Call fetch when component loads
  useEffect(() => {
    fetchCompanyJobApplications();
  }, []);

  return (
    <div className="container p-6 min-w-3xl w-full">
      <div className="overflow-x-auto">
        <table className="min-w-3xl w-full shadow border border-gray-500 max-sm:text-sm">
          <thead className="border-b">
            <tr className="border-b">
              <th className="py-2 px-4 text-left max-sm:hidden">#</th>
              <th className="py-2 px-4 text-left">Job Title</th>
              <th className="py-2 px-4 text-left max-sm:hidden">Date</th>
              <th className="py-2 px-4 text-left max-sm:hidden">Location</th>
              <th className="py-2 px-4 text-left">Applications</th>
              <th className="py-2 px-4 text-left">Visible</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {jobs.map((job, index) => (
              <tr key={job._id} className="text-gray-700">
                <td className="py-2 px-4 text-center border-b max-sm:hidden">
                  {index + 1}
                </td>
                <td className="py-2 px-4 text-left border-b">{job.title}</td>
                <td className="py-2 px-4 text-left border-b max-sm:hidden">
                  {moment(job.createdAt).format("DD MMM, YYYY")}
                </td>
                <td className="py-2 px-4 text-left border-b max-sm:hidden">
                  {job.location}
                </td>
                <td className="py-2 px-4 text-center border-b">
                  {job.applicants}
                </td>
                <td className="py-2 px-4 text-center border-b">
                  <input type="checkbox" className="scale-125" onChange={() => changeJobVisibility(job._id)} checked={job.visible} />
                </td>
                
              </tr>
            ))}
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
