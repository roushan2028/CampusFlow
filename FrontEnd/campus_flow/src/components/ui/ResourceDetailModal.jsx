import React from "react";

export default function ResourceDetailModal({ resource, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800">
            Resource Details
          </h2>

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-red-600 text-xl"
          >
            ✕
          </button>
        </div>

        <h3 className="text-lg font-semibold">{resource.name}</h3>

        <p className="text-sm text-slate-500 mt-1">
          {resource.availability}
        </p>

        <table className="w-full mt-5 text-left">
          <tbody>
            <tr className="border-b">
              <td className="py-3 text-slate-500">Category</td>
              <td className="py-3 font-medium">{resource.type}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 text-slate-500">Capacity</td>
              <td className="py-3 font-medium">{resource.capacity}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 text-slate-500">Location</td>
              <td className="py-3 font-medium">{resource.location}</td>
            </tr>
          </tbody>
        </table>

        <button
          onClick={onClose}
          className="w-full mt-6 rounded-lg bg-blue-600 py-2.5 text-white hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
