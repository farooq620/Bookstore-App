import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";

const Signup = () => {
  const navigate = useNavigate();

  // react-hook-form config
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Submit function
  const onSubmit = (data) => {
    console.log("Signup Data:", data);
    navigate("/");   // Signup ke baad home page
  };

  return (
    <div>
      <dialog id="signup_modal" className="modal" open>
        <div className="modal-box rounded-xl shadow-2xl">

          {/* Close Button */}
          <button
            onClick={() => navigate("/")}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>

          <h3 className="font-bold text-xl text-center mb-5">Create an Account</h3>

          {/* Form Start */}
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Full Name */}
            <div className="mt-4 space-y-2">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Enter your Full Name"
                className="w-full px-3 border rounded-md outline-none py-2"
                {...register("fullname", { required: true })}
              />
              {errors.fullname && (
                <p className="text-red-500 text-sm">Full Name is required</p>
              )}
            </div>

            {/* Email */}
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full px-3 border rounded-md outline-none py-2"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">Email is required</p>
              )}
            </div>

            {/* Password */}
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full px-3 border rounded-md outline-none py-2"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">Password is required</p>
              )}
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="mt-6 w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 duration-300"
            >
              Signup
            </button>
          </form>
          {/* Form End */}

          {/* Redirect to Login */}
          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <button
              className="text-blue-500 underline cursor-pointer"
              onClick={() => {
                document.getElementById("my_modal_3").showModal();
              }}
            >
              Login
            </button>
            <Login />
          </p>

        </div>
      </dialog>
    </div>
  );
};

export default Signup;
