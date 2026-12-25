import React from "react";

export default function RecentActivity() {
  const recentActivity = [
    {
      id: 1,
      message: "Your Seminar Booking was approved",
      time: "10 minutes ago",
    },
    {
      id: 2,
      message: "You submitted a Computer Lab booking request.",
      time: "1 hour ago",
    },
  ];
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 mt-8 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Recent Activity
      </h2>

      <div className="space-y-4">
        {recentActivity.map((activity) => (
          <div key={activity.message}>
            <p className="text-slate-700 text-sm">{activity.message}</p>
            <p className="text-slate-400 text-xs mt-1">{activity.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
