import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Login from './Login';

const Navebar = () => {

    const [theme, setTheme] = useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    );

    const element = document.documentElement;

    // Theme Handler
    useEffect(() => {
        if (theme === "dark") {
            element.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            element.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [theme]);


    // Sticky Navbar Scroll Effect
    const [sticky, setSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    const navItems = (
        <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Course</Link></li>
            <li><Link to="/contect">Contact</Link></li>
            <li><Link to="/about">About</Link></li>
        </>
    );

    return (
        <>
            <div
                className={`max-w-screen-2xl items-center 
                dark:bg-slate-900 dark:text-white 
                container mx-auto md:px-20 px-4 fixed z-50 top-0 left-0 right-0
                ${sticky ? "shadow-md bg-base-100 dark:bg-slate-800" : ""}`}
            >

                <div className="navbar shadow-sm">

                    {/* Left Section */}
                    <div className="navbar-start">
                        {/* Mobile Menu */}
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16" />
                                </svg>
                            </div>

                            <ul
                                tabIndex={0}
                                className="menu dark:bg-slate-900 dark:text-white menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
                            >
                                {navItems}
                            </ul>
                        </div>

                        <a className="text-xl font-bold cursor-pointer">Book Store</a>
                    </div>

                    {/* Center Menu */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {navItems}
                        </ul>
                    </div>

                    {/* Right Section */}
                    <div className="navbar-end space-x-3">

                        {/* Search */}
                        <div className="hidden md:block">
                            <label className="flex items-center gap-2 px-3 py-1 border rounded-md">
                                <svg className="h-5 opacity-50" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24">
                                    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5"
                                        fill="none" stroke="currentColor">
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <path d="m21 21-4.3-4.3"></path>
                                    </g>
                                </svg>

                                <input type="search"
                                    className="grow outline-none"
                                    placeholder="Search"
                                />
                            </label>
                        </div>

                        {/* Dark Mode Toggle */}
                        <button
                            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                            className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-full"
                        >
                            {theme === "light" ? "🌙" : "☀️"}
                        </button>

                        {/* Login Button */}
                        <a
                            className="bg-black text-white px-3 py-2 rounded-md hover:bg-slate-800 duration-300 cursor-pointer"
                            onClick={() => document.getElementById("my_modal_3").showModal()}
                        >
                            Login
                        </a>
                        <Login />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Navebar;
