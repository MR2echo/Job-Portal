import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const RecruiterLoging = () => {
  const navigate = useNavigate();

  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [image, setImage] = useState(false);

  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);

  const { setShowRecruiterLogin, backendUrl, setCompanyToken, setCompanyData } =
    useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (state === "Sign Up" && !isTextDataSubmitted) {
      return setIsTextDataSubmitted(true);
    }

    try {
      if (state === "Login") {
        const { data } = await axios.post(backendUrl + "/api/company/login", {
          email,
          password,
        });

        if (data.success) {
          console.log("Login successful", data);
          setCompanyToken(data.token);
          setCompanyData(data.company);
          localStorage.setItem("companyToken", data.token);
          setShowRecruiterLogin(false);
          navigate("/dashboard");
        } else {
          toast.error(data.message);
        }
      } else {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("image", image);

        const { data } = await axios.post(
          backendUrl + "/api/company/register",
          formData
        );

        if (data.success) {
          console.log("Registration successful", data);
          setCompanyToken(data.token);
          setCompanyData(data.company);
          localStorage.setItem("companyToken", data.token);
          setShowRecruiterLogin(false);
          navigate("/dashboard");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.log("Login error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  });

  return (
    <div className="fixed top-0 left-0 w-full h-full backdrop-blur-sm bg-black/30 flex justify-center items-center z-50">
      <form
        onSubmit={onSubmitHandler}
        action=""
        className="relative bg-white py-4 px-6 rounded-lg text-slate-700 shadow-lg w-96 flex flex-col gap-2"
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium">
          Recruiter {state}
        </h1>
        <p className="text-center text-sm">
          Welcome back! Please sign in to continue
        </p>

        {state === "Sign Up" && isTextDataSubmitted ? (
          <>
            <div className="flex items-center gap-4 my-10">
              <label htmlFor="image">
                <img
                  className="w-16 rounded-full"
                  src={image ? URL.createObjectURL(image) : assets.person_icon}
                  alt=""
                />
                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </label>
              <p>
                Upload Company <br /> Logo
              </p>
            </div>
          </>
        ) : (
          <>
            {state !== "Login" && (
              <div className="flex items-center gap-2 border px-3 py-2 mt-5 rounded-full">
                <img src={assets.person_icon} alt="" />
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Company Name"
                  required
                  className="outline-none border-none focus:ring-0 text-sm"
                />
              </div>
            )}

            <div className="flex items-center gap-2 border px-3 py-2 mt-5 rounded-full">
              <img src={assets.email_icon} alt="" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="outline-none border-none focus:ring-0 text-sm"
              />
            </div>
            <div className="flex items-center gap-2 border px-3 py-2 mt-5 rounded-full">
              <img src={assets.lock_icon} alt="" />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="outline-none border-none focus:ring-0 text-sm"
              />
            </div>
          </>
        )}

        {state === "Login" && (
          <p className="text-sm mt-5 text-blue-500 cursor-pointer">
            Forgot Password?
          </p>
        )}

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 w-full rounded-full cursor-pointer"
        >
          {state === "Login"
            ? "login"
            : isTextDataSubmitted
            ? "Create an account"
            : "Continue"}
        </button>

        {state === "Login" ? (
          <p className="text-center text-sm mt-5">
            Don’t have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={(e) => setState("Sign Up")}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className="text-center text-sm mt-5">
            Already have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={(e) => setState("Login")}
            >
              Login
            </span>
          </p>
        )}

        <img
          className="absolute top-5 right-5 cursor-pointer"
          src={assets.cross_icon}
          alt=""
          onClick={(e) => setShowRecruiterLogin(false)}
        />
      </form>
    </div>
  );
};

export default RecruiterLoging;
