import { useState } from "react";
import ShopPartRegistration from "./User/ShopRegistrationPart";
import UserPartRegistration from "./User/UserPartRegistration";
import { Link } from "react-router-dom";

const Register = () => {
  const [userType, setUserType] = useState("User");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
      <div
        className="
          w-full
          max-w-lg
          backdrop-blur-xl
          bg-white/80
          border
          border-white/40
          rounded-2xl
          shadow-xl
          px-5
          py-5
          sm:px-3
          sm:py-5
          flex
          flex-col
          gap-5
        "
      >
        {/* Header */}
        <div className="flex flex-col gap-3 sm:px-5 sm:py-5">
          <div className="text-center space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-800">
              Create your account
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              Join Shopynker and start shopping smarter
            </p>
          </div>

          <div className="bg-gray-200 flex w-full h-10 rounded-xl mb-5">
            <div
              onClick={() => setUserType("User")}
              className={`${
                userType === "User"
                  ? "bg-blue-500 text-white font-semibold"
                  : "bg-gray-200 text-black"
              } flex-1 flex rounded-xl justify-center items-center cursor-pointer`}
            >
              User
            </div>
            <div
              onClick={() => setUserType("Shop")}
              className={`${
                userType === "Shop"
                  ? "bg-blue-500 text-white font-semibold"
                  : "bg-gray-200 text-black"
              } flex-1 flex rounded-xl justify-center items-center cursor-pointer`}
            >
              Shop
            </div>
          </div>

          {userType === "User" && <UserPartRegistration />}

          {userType === "Shop" && <ShopPartRegistration />}

          {/* Footer */}
          <div className="flex justify-center items-center gap-1 text-xs text-gray-600">
            <span>Already have an account?</span>
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
