import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../data/list.json";
import Cards from "./Cards";

const FreeBook = () => {
  const [mounted, setMounted] = useState(false);
  const filterData = list.filter((item) => item.Category === "Free");

  // ✅ Fix react-slick render bug on reload
  useEffect(() => {
    setMounted(true);
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024, // laptop
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768, // tablet
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (!mounted) return null; // ✅ Prevents initial overlapping render

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      {/* 🧠 Heading Section */}
      <div className=" mb-10 mt-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          Free Offered Courses
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro quas
          vitae quos enim tempora impedit cumque fuga eos minima earum provident.
        </p>
      </div>

      {/* 🧩 Slider Section */}
      <div className="overflow-hidden pb-10">
        <Slider {...settings}>
          {filterData.map((item) => (
            <div key={item.id} className="px-3">
              <Cards item={item} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default FreeBook;
