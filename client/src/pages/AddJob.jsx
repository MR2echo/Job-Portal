import React, { useEffect, useRef, useState, useContext } from "react";
import Quill from "quill";
import { JobCategories, JobLocations } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddJob = () => {
  const [title, setTitle] = useState();
  const [location, setLocation] = useState("Casablanca");
  const [category, setCategory] = useState("Engineering");
  const [level, setLevel] = useState("Entry Level");
  const [salary, setSalary] = useState(0);

  const editoRef = useRef(null);
  const quillRef = useRef(null);

  const { backendUrl, companyToken } = useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const description = quillRef.current.root.innerHTML;

      const { data } = await axios.post(
        backendUrl + "/api/company/post-job",
        {
          title,
          description,
          category,
          location,
          level,
          salary,
        },
        { headers: { Authorization: `Bearer ${companyToken}` } }
      );

      if (data.success) {
        console.log("Job added successfully", data.job);
        toast.success("Job added successfully");
        setTitle("");
        setSalary(0);
        quillRef.current.root.innerHTML = "";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    // Initiala Qill only one
    if (!quillRef.current && editoRef.current) {
      quillRef.current = new Quill(editoRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="container p-4 flex flex-col items-start gap-2 min-w-2xl mx-auto"
    >
      <div className="w-full">
        <p className="mb-2">Job Title</p>
        <input
          type="text"
          placeholder="Enter job title"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
          className="w-full px-3 py-1 border-2 border-gray-300 rounded-md outline-none"
        />
      </div>

      <div className="w-full">
        <p className="mb-2">Job Description</p>
        <div
          className="border-b-2 border-r-2 border-l-2 my-2  border-gray-300"
          ref={editoRef}
        ></div>
      </div>

      <div className="w-full flex flex-col sm:flex-row gap-2 sm:gap-8">
        <div>
          <p className="mb-2">Job Category</p>
          <select
            name=""
            id=""
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            className="w-full px-3 py-1 border-2 border-gray-300 rounded-md outline-none"
          >
            {JobCategories.map((category, index) => (
              <option
                key={index}
                value={category}
                className="text-sm font-medium"
              >
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="mb-2">Job Location</p>
          <select
            name=""
            id=""
            onChange={(e) => setLocation(e.target.value)}
            value={location}
            className="w-full  px-3 py-1 border-2 border-gray-300 rounded-md outline-none"
          >
            {JobLocations.map((location, index) => (
              <option
                key={index}
                value={location}
                className="text-sm font-medium"
              >
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="mb-2">Job Level</p>
          <select
            name=""
            id=""
            onChange={(e) => setLevel(e.target.value)}
            value={level}
            className="w-full  px-3 py-1 border-2 border-gray-300 rounded-md outline-none"
          >
            <option value="Internship" className="text-sm font-medium">
              Internship
            </option>
            <option value="Entry Level" className="text-sm font-medium">
              Entry Level
            </option>
            <option value="Mid Level" className="text-sm font-medium">
              Mid Level
            </option>
            <option value="Senior Level" className="text-sm font-medium">
              Senior Level
            </option>
          </select>
        </div>
      </div>

      <div className="w-full">
        <p className="mb-2">Job Salary</p>
        <input
          type="number"
          placeholder="0"
          onChange={(e) => setSalary(e.target.value)}
          value={salary}
          min={0}
          required
          className="w-full  px-3 py-1 border-2 border-gray-300 rounded-md outline-none"
        />
      </div>

      <button className="bg-black text-white px-4 py-2 mt-3.5 max-w-[200px] w-full">
        ADD
      </button>
    </form>
  );
};

export default AddJob;
