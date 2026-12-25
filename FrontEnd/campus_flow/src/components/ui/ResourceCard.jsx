import React from "react";

export default function ResourceCard({ resource,onviewDetails }) {
  const availabilityStyle = {
    Available: "bg-green-100 text-green-700",
    Booked: "bg-yellow-100 text-yellow-700",
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm ml-5 mt-5 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:border-blue-300 cursor-pointer">
      <h3 className="text-lg font-semibold text-slate-800">{resource.name}</h3>
      <div className="mt-2">
        <p className="text-sm text-slate-500">{resource.type}</p>
        <p className="text-sm text-slate-500 ">Capacity: {resource.capacity}</p>
        <p className="text-sm text-slate-500 ">Location: {resource.location}</p>
      </div>
      <p className="mt-2">
        {" "}
        <span
          className={`text-sm  font-semibold  px-3 py-1   rounded-xl ${availabilityStyle[resource.availability]}`}
        >
          {resource.availability}
        </span>
      </p>
      <button className="w-full bg-blue-500 rounded-lg py-2.5 px-4 mt-2 text-white font-medium text-sm hover:bg-blue-800 transition-all duration-200 " onClick={onviewDetails}>
        Show Details
      </button>
    </div>
  );
}
