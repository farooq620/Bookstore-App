import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const onSubmit = (data) => console.log(data)

    return (
        <div>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">

                    {/* Close Button (same UI) */}
                    <Link
                        to="/"
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                        ✕
                    </Link>

                    <h3 className="font-bold text-lg">Login</h3>

                    {/* Form start here (UI not changed) */}
                    <form onSubmit={handleSubmit(onSubmit)}>

                        {/* Email */}
                        <div className='mt-4 space-y-4'>
                            <span>Email</span>
                            <br />
                            <input
                                type="email"
                                placeholder='Enter your Email'
                                className='w-80 px-3 border rounded-b-md outline-none py-1'
                                {...register("email", { required: true })}
                            />
                            <br />
                            {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                        </div>

                        {/* Password */}
                        <div className='mt-4 space-y-4'>
                            <span>Password</span>
                            <br />
                            <input
                                type="password"
                                placeholder='Enter your Password'
                                className='w-80 px-3 border rounded-b-md outline-none py-1'
                                {...register("password", { required: true })}
                            />
                            <br />
                            {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                        </div>

                        {/* Buttons row (same UI position) */}
                        <div className='flex items-center justify-between'>
                            <button
                                type="submit"
                                className='mt-6 bg-pink-500 text-white py-2 px-4 rounded-md hover:bg-pink-700 duration-300'>
                                Login
                            </button>

                            <p className='mt-6'>
                                Not registered? {" "}
                                <Link to="/signup" className='underline text-blue-500'>
                                    Signup
                                </Link>
                            </p>
                        </div>

                    </form>
                </div>
            </dialog>
        </div>
    )
}

export default Login
