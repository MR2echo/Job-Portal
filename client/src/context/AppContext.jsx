import { useAuth, useUser } from "@clerk/clerk-react";
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:5000"; // remove extra space

  const { user } = useUser();
  const { getToken } = useAuth();

  const [searchFilter, setSearchFilter] = useState({ title: "", location: "" });

  const [isSearched, setIsSearched] = useState(false);

  const [jobs, setJobs] = useState(jobsData);

  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  const [companyToken, setCompanyToken] = useState(null);

  const [companyData, setCompanyData] = useState(
    JSON.parse(localStorage.getItem("companyData")) || null
  );

  const [userData, setUserData] = useState(null);

  const [userApplications, setUserApplications] = useState([]);

  // Function to fetch jobs
  const fetchJobs = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/jobs");
      if (data.success) {
        setJobs(data.jobs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Function to fetch Company Data via /me endpoint
  const fetchCompanyData = async (token) => {
    if (!token) return;

    try {
      const { data } = await axios.get(`${backendUrl}/api/company/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
      if (data.success) {
        setCompanyData(data.company);
        localStorage.setItem("companyData", JSON.stringify(data.company));
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Fetch logged-in user via /me
  const fetchUserData = async () => {
    try  {

      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
      if(data.success) setUserData(data.user);
      else toast.error(data.message);

    } catch (error) {
      toast.error(error.message);
    }
  };


  // Function to fetch user's applied application data
  const fetchUserApplications = async () => {
    try {

      const token = await getToken()

      const {data} = await axios.get(`${backendUrl}/api/users/applications`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (data.success) setUserApplications(data.applications)
      else toast.error(data.message)
    } catch(error) {
      toast.error(error.message)
    }
  }



  // On mount
  useEffect(() => {
    fetchJobs();

    const storedCompanyToken = localStorage.getItem("companyToken");
    if (storedCompanyToken) {
      setCompanyToken(storedCompanyToken);
      fetchCompanyData(storedCompanyToken); // fetch immediately after refresh
    }
  }, []);

  // Fetch companyData when token changes
  useEffect(() => {
    if (companyToken) fetchCompanyData(companyToken);
  }, [companyToken]);

  // Fetch userData when user is available
  useEffect(() => {
    if (user) fetchUserData(); fetchUserApplications();
  }, [user]);

  const value = {
    setSearchFilter,
    searchFilter,
    isSearched,
    setIsSearched,
    jobs,
    setJobs,
    showRecruiterLogin,
    setShowRecruiterLogin,
    companyToken,
    setCompanyToken,
    companyData,
    setCompanyData,
    backendUrl,
    userData,
    setUserData,
    userApplications,
    setUserApplications,
    fetchUserApplications,
  }; // Define your context value here

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
