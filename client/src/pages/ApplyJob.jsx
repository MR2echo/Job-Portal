import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import kconvert from "k-convert";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import Footer from "../components/Footer";
import JobCard from "../components/JobCard";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import { AppContext } from "../context/AppContext";

const ApplyJob = () => {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const { id } = useParams();
  const { jobs, backendUrl, userData, userApplications, fetchUserApplications } = useContext(AppContext);

  const [JobData, setJobData] = useState(null);
  const [ isAlreadyApplied, setIsAlreadyApplied ] = useState(false);

  // Fetch single job
  const fetchJob = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/jobs/${id}`);
      if (data.success) setJobData(data.job);
      else toast.error(data.message);
    } catch (error) {
      toast.error("Error fetching job data");
      console.error(error);
    }
  };

  // Apply Handler
  const applyHandler = async () => {
    try {
      // 1️⃣ Ensure user is logged in
      if (!userData) {
        toast.error("Login to apply for jobs");
        return;
      }

      // 2️⃣ Ensure resume is uploaded
      if (!userData.resume) {
        navigate("/application");
        toast.error("Upload Resume to apply");
        return;
      }

      // 3️⃣ Get Clerk token
      const token = await getToken();

      const { data } = await axios.post(
        `${backendUrl}/api/users/apply`,
        { jobId: JobData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Application submitted successfully!");
        if (typeof fetchUserApplications === "function") await fetchUserApplications();
        navigate("/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error applying for the job");
      console.error(error);
    }
  };

  // Check if user has already applied for the job
const checkAlreadyApplied = () => {
   const hasApplied = userApplications.some(item => item.jobId._id === JobData._id);
   setIsAlreadyApplied(hasApplied);
} 


  useEffect(() => {
    fetchJob();
  }, [id]);

  useEffect(() => {
       if (userApplications.length > 0 && JobData) {
           checkAlreadyApplied();
       }
  }, [JobData, userApplications, id])

  return JobData ? (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col py-10 container px-4 2xl:px-20 mx-auto">
        <div className="bg-white text-black rounded-lg w-full">
          {/* Job Header */}
          <div className="flex justify-center md:justify-between flex-wrap gap-8 px-14 py-20 mb-6 bg-sky-50 border border-sky-400 rounded-xl">
            <div className="flex flex-col md:flex-row items-center ">
              <img
                className="h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border"
                src={JobData.companyId.image}
                alt=""
              />
              <div className="text-center md:text-left text-neutral-700">
                <h1 className="text-2xl sm:text-4xl font-medium">{JobData.title}</h1>
                <div className="flex flex-row flex-wrap max-md:justify-center gap-y-2 gap-6 items-center text-gray-600 mt-2">
                  <span className="flex items-center gap-1">
                    <img src={assets.suitcase_icon} alt="" />
                    {JobData.companyId.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.location_icon} alt="" />
                    {JobData.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.person_icon} alt="" />
                    {JobData.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.money_icon} alt="" />
                    CTC: {kconvert.convertTo(JobData.salary)}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center">
              <button
                onClick={applyHandler}
                className="bg-blue-600 p-2.5 px-10 text-white rounded cursor-pointer"
              >
                { isAlreadyApplied ? "Already Applied" : "Apply Now" }
              </button>
              <p className="mt-1 text-gray-600">
                Posted {moment(JobData.date).fromNow()}
              </p>
            </div>
          </div>

          {/* Job Content */}
          <div className="flex flex-col lg:flex-row justify-between items-start">
            <div className="w-full lg:w-2/3">
              <h2 className="font-bold text-2xl mb-4">Job description</h2>
              <div
                className="rich-text"
                dangerouslySetInnerHTML={{ __html: JobData.description }}
              />
              <button
                onClick={applyHandler}
                className="bg-blue-600 p-2.5 px-10 text-white rounded mt-10 cursor-pointer"
              >
                { isAlreadyApplied ? "Already Applied" : "Apply Now" }
              </button>
            </div>

            <div className="w-full lg:w-1/3 mt-8 lg:mt-0 lg:ml-8 space-y-5">
              <h2>
                More jobs from {JobData?.companyId?.name || "Unknown Company"}
              </h2>
               {Array.isArray(jobs) && (() => {
      const appliedJobIds = new Set(
        userApplications.map(app => app.jobId && app.jobId._id)
      );

      const filteredJobs = jobs.filter(
        (job) =>
          job._id !== JobData?._id &&
          job?.companyId?._id === JobData?.companyId?._id &&
          !appliedJobIds.has(job._id) // ✅ exclude jobs already applied
      );

      return filteredJobs.length > 0 ? (
        filteredJobs.slice(0, 4).map((job, index) => (
          <JobCard key={job._id || index} job={job} />
        ))
      ) : (
        <p className="text-gray-600 text-lg font-semibold text-center mt-4">
          No more jobs from this company.
        </p>
      );
  })()}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <Loading />
  );
};

export default ApplyJob;
