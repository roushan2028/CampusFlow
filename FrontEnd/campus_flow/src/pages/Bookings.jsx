import React, { useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import toast from "react-hot-toast";

export default function Bookings() {
  const emptyForm = {
    selectedResource: "",
    bookingDate: "",
    startTime: "",
    endTime: "",
    purpose: "",
  };
  const [formData, setFormData] = useState(emptyForm);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formError, setFormError] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [searchResource, setSearchResource] = useState("");
  const [searchStatus, setSearchStatus] = useState("All");

  const [bookings, setBookings] = useState([
    {
      id: 1,
      resource: "Seminar Hall",
      date: "10 Dec 2026",
      time: "10:00 AM - 12:00 PM",
      status: "Approved",
    },
    {
      id: 2,
      resource: "Computer Lab",
      date: "11 Dec 2026",
      time: "02:00 PM - 04:00 PM",
      status: "Pending",
    },
    {
      id: 3,
      resource: "Conference Room",
      date: "12 Dec 2026",
      time: "11:00 AM - 01:00 PM",
      status: "Rejected",
    },
  ]);

  const filterbooking = bookings.filter((booking) => {
    const matchedBooking = booking.resource
      .toLowerCase()
      .includes(searchResource.toLowerCase());
    const colStatus = searchStatus === "All" || booking.status === searchStatus;

    return matchedBooking && colStatus;
  });

  const statusColor = {
    Approved: "bg-green-300 text-green-800",
    Pending: "bg-yellow-300 text-yellow-800",
    Rejected: "bg-red-300 text-red-800",
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setFormError("");
    setIsValid(false);
  };

  const handleSubmit = () => {
    setFormError("");

    if (
      !formData.selectedResource ||
      !formData.bookingDate ||
      !formData.startTime ||
      !formData.endTime ||
      !formData.purpose.trim()
    ) {
      setFormError("Please fill in all the blanks");
      setIsValid(false);
      return;
    }

    const today = new Date().toLocaleDateString("en-CA");

    if (formData.bookingDate < today) {
      setFormError("You cannot took a resource from past date");
      setIsValid(false);
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setFormError("End time must be later than start time.");
      setIsValid(false);
      return;
    }
    const newBooking = {
      id: Date.now(),
      resource: formData.selectedResource,
      date: new Date(formData.bookingDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      time: `${formData.startTime} - ${formData.endTime}`,
      purpose: formData.purpose,
      status: "Pending",
    };
    setFormError("All details are valid! Ready to Submit.");
    setIsValid(true);
    setBookings((prevBooking) => [...prevBooking, newBooking]);
    setFormData(emptyForm);
    setFormError("");
    setShowBookingForm(false);
    setIsValid(false);
    toast.success("Booking submitted successfully!");
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl text-slate-800 font-bold">My Booking Page</h1>
        <p className="mt-2 text-md text-slate-600">
          Manage and Track your Campus Resource Booking Status.
        </p>

        <div className="mt-5 text-xl border border-slate-200 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-2xl font-semibold text-slate-800">
            Booking History
          </h2>

          <div className="flex">
            <input
              type="text"
              placeholder="Search Resource"
              value={searchResource}
              onChange={(e) => setSearchResource(e.target.value)}
              className="w-full md:w-1/2 p-2 rounded-lg bg-slate-200 border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              onChange={(e) => setSearchStatus(e.target.value)}
              className="w-full md:w-1/2 p-2 bg-slate-200 rounded-lg ml-5  outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-slate-500 text-sm">
                <th className="py-3">Booking ID</th>
                <th className="py-3">Resource</th>
                <th className="py-3">Date</th>
                <th className="py-3">Time</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filterbooking.map((booking) => (
                <tr key={booking.id} className="border-b border-slate-200">
                  <td className="py-3">#{booking.id}</td>
                  <td className="py-3">{booking.resource}</td>
                  <td className="py-3">{booking.date}</td>
                  <td className="py-3">{booking.time}</td>
                  <td className="py-3">
                    <span
                      className={`px-1 py-1 rounded-lg ${statusColor[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          onClick={() => setShowBookingForm(true)}
          className="mt-4 border rounded-lg bg-blue-600 text-white px-3 py-2 font-semibold text-lg "
        >
          Create New Booking
        </button>
      </div>
      {showBookingForm && (
        <div className="border border-slate-200 rounded-lg bg-white p-5 mt-5 shadow-sm">
          <h2 className="font-semibold text-slate-800 text-2xl mb-6">
            Create new Booking
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Resource
              </label>
              <select
                value={formData.selectedResource}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    selectedResource: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 p-3 bg-white"
              >
                <option value="">Choose a Resource</option>
                <option value="Seminar Hall">Seminar Hall</option>
                <option value="Conference Room">Conference Room</option>
                <option value="Computer Lab">Computer Lab</option>
                <option value="Sports Complex">Sports Complex</option>
                <option value="Language Lab">Language Lab</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Booking Date
              </label>
              <input
                value={formData.bookingDate}
                type="date"
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    bookingDate: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 p-3 bg-white "
              ></input>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Start Time
              </label>
              <input
                value={formData.startTime}
                type="time"
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    startTime: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 p-3 bg-white "
              ></input>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                End Time
              </label>
              <input
                value={formData.endTime}
                type="time"
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    endTime: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 p-3 bg-white "
              ></input>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Purpose of Booking
              </label>
              <textarea
                value={formData.purpose}
                type="text"
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    purpose: e.target.value,
                  }))
                }
                placeholder="Explain why you need this resource..."
                rows="3"
                className="w-full rounded-lg border border-slate-300 p-3 bg-white  "
              />
            </div>
          </div>
          {formError && (
            <p
              className={`text-sm font-medium ${isValid ? "text-green-600" : "text-red-600"} mt-4`}
            >
              {formError}
            </p>
          )}
          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSubmit}
              className="rounded-lg bg-blue-600 px-3 py-2 text-lg font-semibold text-white mr-5"
            >
              Submit Request
            </button>
            <button
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-white bg-red-700 hover:bg-red-400 font-semibold text-lg"
              onClick={() => {
                resetForm();
                setShowBookingForm(false);
              }}
            >
              Cancel
            </button>
            <button
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-white bg-green-700 hover:bg-green-400 font-semibold text-lg"
              onClick={() => {
                resetForm();
              }}
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

// improve the validation message....
