import React, { useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import toast from "react-hot-toast";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Ayansh Kumar",
    email: "ayansh123@gmail.com",
    department: "Computer Science",
  });

  const emptyData = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const [passwordData, setPasswordData] = useState(emptyData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prevProf) => ({
      ...prevProf,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSave = () => {
    toast.success("Profile Updated Successfully");
  };

  const handlePassword = () => {
    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all password fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords and Confirm Password do not match");
      return;
    }

    toast.success("Password Updated Successfully");
    setPasswordData(emptyData);
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl text-gray-800 font-bold">Settings</h1>
        <p className="mt-1 text-gray-500">
          Manage your accounts and preferences
        </p>
      </div>

      <div className="mt-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">Profile Setting</h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your account information
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="text"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Department
            </label>
            <input
              type="text"
              name="department"
              value={profile.department}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className="bg-blue-600 rounded-lg p-2 font-semibold text-lg text-white hover:bg-blue-800"
          >
            Save Changes
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">Change Password</h2>

        <p className="mt-1 text-sm text-gray-500">
          Update your account password.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Current Password
            </label>
            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              New Password
            </label>
            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Confirm New Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={handlePassword}
            className="bg-blue-600 rounded-lg p-2 font-semibold text-lg text-white hover:bg-blue-800"
          >
            Update New Password
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
