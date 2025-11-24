import React from "react";

const Cards = ({ item }) => {
  return (
    <div className="card  dark:bg-slate-900 dark:text-white dark:border bg-base-100 w-full sm:w-[90%] shadow-md hover:shadow-xl transition-all  mx-auto mt-4 rounded-xl hover:scale-105 duration-300">
      <figure>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-56 object-cover rounded-t-xl"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title flex justify-between items-center">
          <span>{item.name}</span>
          <div className="badge badge-secondary">{item.Category}</div>
        </h2>

        <p className="text-gray-600 dark:text-gray-300 text-sm">
          {item.title}
        </p>

        <div className="card-actions flex justify-between items-center mt-3">
          <div className="badge badge-outline text-sm font-semibold">
            ${item.price}
          </div>
          <div className="badge badge-outline cursor-pointer hover:bg-pink-500 hover:text-white duration-300">
            Buy Now
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
