import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn, openSignUp, isSignedIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();

  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <div className="py-3 shadow">
      <div className="container flex justify-between items-center px-4  py-2 2xl:px-20 mx-auto">
        <img
          onClick={() => navigate("/")}
          className="cursor-pointer"
          src={assets.logo}
          alt="Logo"
        />

        {user ? (
          <div className="flex items-center gap-2.5">
            <Link
              to={"/application"}
              className="border-r-2 px-1.5 border-blue-500"
            >
              Applied
            </Link>
            <p className="max-sm:hidden">Hi! {user.lastName}</p>
            <UserButton />
          </div>
        ) : (
          <div className="flex gap-4 max-sm:text-xs items-center">
            <button
              onClick={(e) => setShowRecruiterLogin(true)}
              className="text-gray-600 cursor-pointer font-medium"
            >
              Recruiter Login
            </button>
            <button onClick={(e) => openSignUp()} className="bg-blue-500 text-white px-6 py-2 cursor-pointer rounded-md">Register</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
