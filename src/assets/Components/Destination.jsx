import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Card } from 'antd';
import { AppContext, useAppcontext } from './AppContext';
import { Link } from 'react-router-dom';

export default function Destination() {
  const { book, tourData, bookNow, msg, setMsg } = useAppcontext();

  useEffect(() => {
    if (msg.length > 0) {
      const timer = setTimeout(() => {
        setMsg([]);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  return (
    <div className="w-full py-20 px-4 sm:px-6 md:px-10 text-center flex flex-col items-center space-y-10 overflow-hidden">
      <div className="w-full max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Destinations
        </h1>
        <p className="text-sm sm:text-base md:text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
        {tourData.map((tour, indx) => (
          <Card
            key={tour.id}
            className="hover:scale-105 transition duration-200"
          >
            <img
              src={tour.img}
              alt=""
              className="w-full h-48 object-cover rounded"
            />

            <p className="text-lg sm:text-xl font-bold mt-3">
              {tour.place}
            </p>

            <p className="text-lg font-semibold mt-2">
              ${tour.price}/person
            </p>

            <ul className="text-sm sm:text-base text-left mt-3 space-y-1">
              <li className="font-semibold list-none">What's Included</li>
              <li>Hotel Accommodation</li>
              <li>Tickets</li>
              <li>Food</li>
              <li>Visa</li>
            </ul>

            <button
              onClick={() => bookNow(indx, tour)}
              className="bg-black text-white w-full py-2 mt-4 rounded"
            >
              BOOK NOW
            </button>

            <Link to="/booking">
              <button className="bg-gray-800 text-white w-full py-2 mt-2 rounded">
                SEE BOOKING DETAILS
              </button>
            </Link>
          </Card>
        ))}
      </div>

      <div className="fixed bottom-5 right-5 space-y-2 z-50">
        {msg.map((tour, index) => (
          <p
            key={index}
            className="bg-black text-white px-4 py-2 rounded shadow"
          >
            Your tour for {tour.place} is booked
          </p>
        ))}
      </div>
    </div>
  );
}
