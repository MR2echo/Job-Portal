import { useAuth, useUser } from "@clerk/clerk-react";
import axios from "axios";
import moment from "moment";
import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { assets, jobsApplied } from "../assets/assets";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { AppContext } from "../context/AppContext";

const Application = () => {

  const { user } = useUser()
  const { getToken } = useAuth()

  const [isEdit, setsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  const { backendUrl, userData, userApplications, fetchUserData } = useContext(AppContext)


  const updateResume = async () => {

    try {

      const formData = new FormData();
      formData.append("resume", resume);

      const token = await getToken()

      const { data } = await axios.post(backendUrl + "/api/users/update-resume", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (data.success) {
        toast.success(data.message)
        await fetchUserData()
      } else{
        toast.error(data.message)
      }


    } catch (error) {
      toast.error(error.message)
      console.log("Error in updating resume:", error);
    }

    setsEdit(false)
    setResume(null)
  }

  return (
    <>
      <Navbar />
      <div className="container 2xl:px-20 py-10 px-4 min-h-[65vh] mx-auto">
        <h2 className="text-xl font-semibold">Your Resume</h2>
        <div className="flex gap-2 mb-6 mt-4">
          {isEdit || userData && userData.resume === "" ? (
            <>
              <label
                htmlFor="resumeUpload"
                className="flex items-center cursor-pointer"
              >
                <p className="bg-blue-100 text-blue-500 px-4 py-2 rounded-md mr-2.5">
                  { resume ? resume.name : "Select Resume" }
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
                onClick={updateResume}
                className="bg-green-100 text-green-500 px-4 py-2 rounded-md"
              >
                Save
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <a 
  href={userData?.resume} 
  target="_blank" 
  rel="noopener noreferrer" 
  className="text-blue-600 py-2 border border-blue-600 rounded-md px-4"
>
  View Resume
</a>

              <button
                onClick={() => setsEdit(true)}
                className="border border-gray-600 text-black px-4 py-2 rounded-md cursor-pointer"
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
            {userApplications.map((job, index) =>
              true ? (
                <tr
                  key={index}
                  className="border-b border-gray-200 dark:border-gray-700"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800 flex items-center gap-2">
                    <img src={job.companyId.image} className="w-10 h-10 rounded-full" alt="" />
                    {job.companyId.name}
                  </td>
                  <td className="px-6 py-4">{job.jobId.title}</td>
                  <td className="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                    {job.jobId.location}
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
