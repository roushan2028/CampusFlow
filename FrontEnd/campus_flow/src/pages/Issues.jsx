import React, { useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { ClipboardList, AlertCircle, Clock, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function Issues() {
  const [showIssueForm, setShowIssueForm] = useState(false);
  const emptyForm = {
    title: "",
    category: "",
    location: "",
    description: "",
  };
  const [issueForm, setIssueForm] = useState(emptyForm);
  const [isValidation, setIsValidation] = useState("");

  const [issues, setIssues] = useState([
    {
      id: 1,
      title: "Projector Not working",
      category: "Electrical",
      location: "Conference Room",
      description: "Please resolve it as soon",
      status: "Open",
      createdAt: "5 DEC 2026",
    },
    {
      id: 2,
      title: "Air Conditioner Not Cooling",
      category: "Electrical",
      location: "Meeting Room",
      description: "The AC is running but not cooling properly.",
      status: "In Progress",
      createdAt: "6 DEC 2026",
    },
    {
      id: 3,
      title: "Wi-Fi Connection Unavailable",
      category: "Network",
      location: "Computer Lab",
      description: "Unable to connect to the office Wi-Fi network.",
      status: "Open",
      createdAt: "7 DEC 2026",
    },
  ]);

  const issueStats = [
    {
      title: "Total Issues",
      value: 24,
      icon: ClipboardList,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Open Issues",
      value: 8,
      icon: AlertCircle,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      title: "In Progress",
      value: 10,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      title: "Resolved",
      value: 6,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  const resetform = () => {
    setIssueForm(emptyForm);
    setIsValidation("");
  };

  const handleSubmit = () => {
    setIsValidation("");

    if (
      !issueForm.category ||
      !issueForm.title.trim() ||
      !issueForm.location.trim() ||
      !issueForm.description.trim()
    ) {
      setIsValidation("Please fill all the blanks!");
      return;
    }

    const newIssue = {
      id: Date.now(),
      title: issueForm.title,
      category: issueForm.category,
      location: issueForm.location,
      description: issueForm.description,
      status: "Open",
      createdAt: new Date().toLocaleDateString(),
    };

    setIssues((prev) => [...prev, newIssue]);
    toast.success("Issue successfully submited");
    setShowIssueForm(false);
    setIssueForm(emptyForm);
    setIsValidation("");
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="font-bold text-2xl text-slate-800">Issue Management</h1>
        <p className="text-slate-500 mt-2">
          Report and track Maintenance Issues across ampus.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {issueStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-lg border border-slate-200 shadow-sm p-5"
              >
                <div className="flex items-center justify-between">
                  <div className={`${stat.bg} p-3 rounded-lg`}>
                    <Icon className={stat.color} size={24} />{" "}
                  </div>
                </div>

                <h2 className="text-slate-800 text-3xl font-bold mt-4">
                  {stat.value}
                </h2>

                <p className="text-slate-800 mt-1">{stat.title}</p>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => setShowIssueForm(true)}
          className="bg-blue-600 text-bold  px-3 py-2 text-xl rounded-lg text-white mt-4"
        >
          Report New Issue
        </button>
        {showIssueForm && (
          <div className="mt-6 bg-white border border-slate-300 shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Report a Maintenance Issue
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Issue Title
                </label>
                <input
                  value={issueForm.title}
                  type="text"
                  onChange={(e) =>
                    setIssueForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                ></input>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Select Issue Category
                </label>
                <select
                  value={issueForm.category}
                  onChange={(e) =>
                    setIssueForm((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Category</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Network">Network</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>
                <input
                  value={issueForm.location}
                  type="text"
                  onChange={(e) =>
                    setIssueForm((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  value={issueForm.description}
                  onChange={(e) =>
                    setIssueForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {isValidation && (
                <p className="mb-4 text-sm text-red-600">{isValidation}</p>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handleSubmit}
                className="rounded-lg bg-blue-600 px-3 py-2 text-lg font-semibold text-white mr-5"
              >
                Submit Issue
              </button>
              <button
                className="rounded-lg border border-slate-300 px-5 text-lg py-2.5 text-white bg-red-700 hover:bg-red-400 font-semibold"
                onClick={() => {
                  resetform();
                  setShowIssueForm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-800">Reported Issues</h2>
          <p className="text-slate-500 mt-1">
            View and track all reported maintenance issues.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
