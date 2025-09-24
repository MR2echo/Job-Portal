import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../components/Loading";
import { AppContext } from "../context/AppContext";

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
  const { backendUrl, companyToken } = useContext(AppContext);

  // ✅ خاصها تكون Array ماشي false
  const [applicants, setApplicants] = useState([]);

  // Function to fetch company Job Applications data
  const fetchCompanyJobApplications = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/company/applicants`, {
        headers: { Authorization: `Bearer ${companyToken}` },
      });

      if (data.success && Array.isArray(data.applications)) {
        // ✅ نستعمل spread قبل reverse باش مانبدلش الأصل
        setApplicants([...data.applications].reverse());
      } else {
        toast.error(data.message || "No applications found");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobApplications();
    }
  }, [companyToken]);

  return applicants ? applicants.length === 0 ? (<div></div>) :  (
    <div className="container p-6 min-w-5/6 w-full">
      <table className="min-w-5/6 w-full shadow border border-gray-500 max-sm:text-sm">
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
       <tbody className="divide-y divide-gray-200">
  {applicants.map((application) => (
    <tr key={application._id}>
      {/* User Name */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
        {application?.userId?.firstName} {application?.userId?.lastName}
      </td>

      {/* Job Title */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
        {application?.jobId?.title}
      </td>

      {/* Status */}
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            application.status === "Applied"
              ? "bg-yellow-100 text-yellow-800"
              : application.status === "Accepted"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {application.status}
        </span>
      </td>
    </tr>
  ))}
</tbody>


      </table>
    </div>
  ) : <Loading />;
};

export default ViewApplications;
