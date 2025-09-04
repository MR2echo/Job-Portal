import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import kConvert from "k-convert";
import moment from "moment/moment";
import JobCard from "../components/JobCard";
import Footer from "../components/Footer";

const ApplyJob = () => {
  const { id } = useParams();
  const [JobData, setJobData] = useState(null);
  const { jobs } = useContext(AppContext);

  const fetchJobData = () => {
    const data = jobs.filter((job) => job._id === id);
    if (data.length !== 0) {
      setJobData(data[0]);
      console.log(data[0]);
    }
  };

  useEffect(() => {
    if (jobs.length > 0) {
      fetchJobData();
    }
  }, [id, jobs]);

  return JobData ? (
    <>
      <Navbar />
      <div className="container 2xl:px-20 py-6 my-20 min-h-screen flex flex-col mx-auto  rounded-md">
        <div className="bg-white text-black rounded-lg w-full">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between flex-wrap gap-8 px-16 py-10  bg-sky-50 border border-sky-500 rounded-md">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                className="bg-white h-24 p-5 mr-5 max-md:mb-5 rounded-md"
                src={JobData.companyId.image}
                alt=""
              />
              <div className="text-center md:text-left text-neutral-700">
                <h1 className="2xl:text-2xl sm:text-4xl font-medium">
                  {JobData.title}
                </h1>

                <div className="flex flex-col md:flex-row max-md:justify-center items-center gap-y-3 gap-6 text-gray-600 mt-4 text-sm font-light">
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
                    CTC: {kConvert.convertTo(JobData.salary)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center max-md:w-[300px]">
              <button className="bg-blue-500 text-white px-6 py-2.5 cursor-pointer rounded-md">
                Apply Now
              </button>
              <p className="mt-1 text-gray-600">
                Posted {moment(JobData.date).fromNow()}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start my-24  shadow-lg rounded-md">
            {/* Left Section Job Description */}
            <div className="w-full lg:w-2/3 px-6 rounded-lg mx-6 mb-10">
              <h2 className="font-bold text-2xl mb-2">Job Description</h2>
              <div
                className="job_description rich-text"
                dangerouslySetInnerHTML={{ __html: JobData.description }}
              ></div>
              <button className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md">
                Apply Now
              </button>
            </div>
            {/* Right Section More JObs */}
            <div className="w-full lg:w-1/3 px-6 mx-6 mb-10 lg:mt-0 lg:ml-8 space-y-6">
              <h2>More Jobs from {JobData.companyId.name}</h2>
              {jobs
                .filter(
                  (job) =>
                    job.companyId._id === JobData.companyId._id &&
                    job._id !== JobData._id
                )
                .slice(0, 3)
                .map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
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
