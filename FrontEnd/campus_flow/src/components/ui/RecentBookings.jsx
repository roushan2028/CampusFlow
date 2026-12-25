import React from "react";

export default function RecentBookings() {
  const bookings = [
    {
      id: 1,
      resource: "Seminar Hall",
      date: "10 Dec 2026",
      time: "10:00 AM",
      status: "Approved",
    },
    {
      id: 2,
      resource: "Computer Lab",
      date: "11 Dec 2026",
      time: "02:00 PM",
      status: "Pending",
    },
    {
      id: 3,
      resource: "Conference Room",
      date: "12 Dec 2026",
      time: "11:00 AM",
      status: "Rejected",
    },
  ];
  const statusStyles = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
  };
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
      <h2 className="text-xl font-semibold text-slate-800 mb-5">
        Recent Bookings
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b text-sm text-slate-500">
            <th className="py-3">Resource</th>
            <th className="py-3">Date</th>
            <th className="py-3">Time</th>
            <th className="py-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => {
            return (
              <tr key={booking.id} className="border-b border-slate-100">
                <td className="py-3">{booking.resource}</td>
                <td className="py-3">{booking.date}</td>
                <td className="py-3">{booking.time}</td>
                <td> <span className={`py-1 px-3 rounded-full text-sm font-medium  ${statusStyles[booking.status]}`}>{booking.status}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
