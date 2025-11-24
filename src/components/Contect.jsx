import React, { useState, useEffect } from 'react'
import { useForm } from "react-hook-form"
import Navebar from './Navebar'
import Footer from './Footer'

const Contect = () => {

  const { register, handleSubmit, formState: { errors } } = useForm()
  const onSubmit = (data) => console.log(data)

  // ======================
  // DARK MODE LOGIC
  // ======================
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light")

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [theme])

  return (
    <>
      <Navebar />

      {/* Dark Mode Toggle Button */}
      {/* <div className="flex justify-end container mx-auto mt-4 px-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="px-4 py-2 bg-gray-800 text-white dark:bg-gray-200 dark:text-black rounded-lg transition"
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div> */}

      <div className="container mx-auto max-w-3xl mt-12 mb-20 p-8 
                      bg-white dark:bg-gray-900 
                      rounded-2xl shadow-xl 
                      text-black dark:text-white" >

        <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>

        <form  onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">

          {/* Full Name */}
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="w-full px-4 py-2 border dark:border-gray-700 rounded-md outline-none 
                         focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-800"
              placeholder="Enter your full name"
            />
            {errors.name && <p className="text-red-400 text-sm">Name is required</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="w-full px-4 py-2 border dark:border-gray-700 rounded-md outline-none 
                         focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-800"
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-400 text-sm">Email is required</p>}
          </div>

          {/* Gender */}
          <div>
            <label className="block font-semibold mb-1">Gender</label>
            <select
              {...register("gender")}
              className="w-full px-4 py-2 border dark:border-gray-700 rounded-md outline-none 
                         bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-400"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block font-semibold mb-1">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="w-full px-4 py-2 border dark:border-gray-700 rounded-md h-28 outline-none 
                         bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-400"
              placeholder="Write your message here..."
            ></textarea>
            {errors.message && <p className="text-red-400 text-sm">Message is required</p>}
          </div>

          {/* Submit Button */}
          <button
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold text-lg 
                       hover:bg-blue-700 transition dark:bg-blue-500 dark:hover:bg-blue-600"
            type="submit"
          >
            Send Message
          </button>

        </form>
      </div>
        <Footer/>
    </>
  )
}

export default Contect
