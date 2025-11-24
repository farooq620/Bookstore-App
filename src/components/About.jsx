import React from 'react'
import Navebar from './Navebar'
import Footer from './Footer'

const About = () => {
    return (
        <>
            {/* Full page background fix + Navbar ke neeche space */}
            <div className="dark:bg-slate-900 dark:text-white min-h-screen pt-24">

                <Navebar />

                <div className="max-w-5xl mx-auto mt-5 p-6 text-black dark:text-white">

                    <h1 className="text-5xl font-bold text-center mb-6">About Our BookStore</h1>

                    <img
                        src="https://media.istockphoto.com/id/498838732/photo/lots-of-books-at-the-library.jpg?s=170667a&w=0&k=20&c=Sd7Quq3TNd-9ZrLlbvfuO44uTV2kIOsOkbKF9WnI1FE="
                        alt="Book Image"
                        className="w-full h-80 object-cover rounded-2xl shadow-lg mb-8"
                    />

                    <p className="text-lg leading-8 mb-6">
                        Welcome to <span className="font-bold">BookVerse</span>, your ultimate destination for
                        discovering worlds beyond imagination. Humari bookstore sirf ek jagah nahi, ek
                        *experience* hai jahan har page aap ko naye safar par le jata hai.
                    </p>

                    <p className="text-lg leading-8 mb-6">
                        Fiction ho, science ho, history ho ya motivation — humare paas har reader ke liye
                        perfect collection mojood hai. Hamara mission hai ke har insaan ko uska perfect
                        book-match mile.
                    </p>

                    <p className="text-lg leading-8 mb-6">
                        Humari bookstore modern technology par build ki gayi hai jahan dark mode aur light
                        mode dono available hain taake aap comfortable reading feel kar saken.
                    </p>

                    <p className="text-lg leading-8 font-semibold text-center mt-10">
                        📚 Thank you for being a part of the BookVerse family!
                    </p>
                </div>

                <Footer />
            </div>
        </>
    )
}

export default About
