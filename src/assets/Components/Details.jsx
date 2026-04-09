import React, { useContext,useState, useMemo } from 'react'
import { AppContext, useAppcontext } from './AppContext'

export default function Details() {
  const { book, setBook } = useAppcontext();

  const slowFunction = () => {
    for (let i = 0; i < 10; i++) {
      console.log("working...");
    }
    return book.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
  };

  const subtotal = useMemo(() => {
    return slowFunction();
  }, [book]);

  const remove = (idx) => {
    setBook((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="w-full py-10 px-4 sm:px-6 md:px-10 space-y-10">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Your Booking Details
        </h1>
        <p className="text-sm sm:text-base md:text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div className="max-w-5xl mx-auto space-y-5">
        {book.length === 0 ? (
          <p className="text-center text-gray-500">No bookings yet</p>
        ) : (
          book.map((tour, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-100 p-4 rounded shadow"
            >
              <div className="space-y-2 text-left">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                  {tour.place}
                </h1>
                <p className="text-sm sm:text-base">
                  Qty: {tour.quantity || 1}
                </p>
                <p className="text-red-700 font-semibold">
                  ${tour.price}
                </p>
              </div>
              <button
                onClick={() => remove(index)}
                className="mt-3 sm:mt-0 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500 transition"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
      <div className="max-w-5xl mx-auto flex justify-end">
        <p className="bg-black text-white text-lg sm:text-xl font-semibold px-4 py-2 rounded">
          Total: ${subtotal}
        </p>
      </div>
    </div>
  );
}
