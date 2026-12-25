import React from "react";

export default function StatCard({ title, value, description,icon }) {
    const Icon = icon;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <Icon size={24}/>
      <h3 className="text-sm font-medium text-slate-500">{title}</h3>
      <p className="text-3xl font-bold text-slate-800 mt-2">{value}</p>
      <p className="text-sm text-slate-500 mt-2">{description}</p>
    </div>
  );
}
