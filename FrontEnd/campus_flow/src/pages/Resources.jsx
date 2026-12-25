import React, { useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import ResourceCard from "../components/ui/ResourceCard";
import ResourceDetailModal from "../components/ui/ResourceDetailModal";

export default function Resources() {
  const [searchResource, setSearchResources] = useState("");
  const [selectCategory, setSelectCategory] = useState("All");
  const [selectResource, setSelectResource] = useState(null);

  const resources = [
    {
      id: 1,
      name: "Conference Room",
      type: "Meeting Room",
      location: "Administration Block",
      capacity: 20,
      availability: "Booked",
    },
    {
      id: 2,
      name: "Seminar Hall",
      type: "Hall",
      location: "Academic Block",
      capacity: 100,
      availability: "Available",
    },
    {
      id: 3,
      name: "Computer Lab",
      type: "Laboratory",
      location: "Block A",
      capacity: 40,
      availability: "Available",
    },
    {
      id: 4,
      name: "Sports Complex",
      type: "Sports",
      location: "Sports Block",
      capacity: 50,
      availability: "Available",
    },
    {
      id: 5,
      name: "Language Lab",
      type: "Laboratory",
      location: "Block B",
      capacity: 60,
      availability: "Booked",
    },
  ];
  const filteredResources = resources.filter((resources) => {
    const matchSearch = resources.name
      .toLowerCase()
      .includes(searchResource.toLocaleLowerCase());
    const matchCategory =
      selectCategory === "All" || resources.type === selectCategory;

    return matchSearch && matchCategory;
  });
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 ml-5">
        Campus Resources
      </h1>
      <p className="text-slate-500 mt-2 ml-5">
        Browse and Explore Campus Resources
      </p>
      <input
        type="text"
        placeholder="Search Resources..."
        value={searchResource}
        onChange={(e) => setSearchResources(e.target.value)}
        className="w-full md:w-1/2 mt-6 p-3 border border-slate-300 rounded-lg outline-none ml-5 focus:ring-2 focus:ring-blue-500 bg-white"
      />
      <select
        value={selectCategory}
        onChange={(e) => setSelectCategory(e.target.value)}
        className="mt-4 md:mt-6 ml-5 p-3 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
      >
        <option value="All">All Category</option>
        <option value="Meeting Room">Meeting Room</option>
        <option value="Hall">Hall</option>
        <option value="Laboratory">Laboratory</option>
        <option value="Sports">Sports</option>
      </select>
      <button
        className="border border-blue-600 rounded-lg px-5 py-3 bg-blue-600 ml-5 hover:bg-blue-700 hover:shadow-md transition-all duration-200 text-white font-medium text-sm "
        onClick={() => {
          setSearchResources("");
          setSelectCategory("All");
        }}
      >
        Reset Filter
      </button>
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-2 gap-5">
          {filteredResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onviewDetails={() => {
                setSelectResource(resource);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 mt-8">
          <h3 className="text-xl text-slate-700 font-semibold">
            No Matching Resource Found!
          </h3>
          <p className="text-slate-500 mt-2">Try changing search or category</p>
        </div>
      )}
      {selectResource && (
        <ResourceDetailModal
          resource={selectResource}
          onClose={() => setSelectResource(null)}
        />
      )}
    </DashboardLayout>
  );
}
