import React, { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";

export default function Settings() {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const emptyData = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const [passwordData, setPasswordData] = useState(emptyData);

  const [profileSaving, setProfileSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Populate profile when AuthContext loads the user
  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  // handle change in user name and email
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prevProf) => ({
      ...prevProf,
      [name]: value,
    }));
  };

  // handle password change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Update Profile API
  const handleSave = async () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error("Name and email are required");
      return;
    }

    try {
      setProfileSaving(true);

      const response = await api.patch("/auth/updateprofile", {
        name: profile.name.trim(),
        email: profile.email.trim(),
      });

      updateUser(response.data.user);

      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed");
    } finally {
      setProfileSaving(false);
    }
  };

  // Change Password API
  const handlePassword = async () => {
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

    try {
      setPasswordSaving(true);

      const response = await api.patch("/auth/changepassword", {
        currentPassword,
        newPassword,
        confirmPassword,
      });

      toast.success(response.data.message);
      setPasswordData({ ...emptyData });
    } catch (error) {
      toast.error(error.response?.data?.message || "Password update failed");
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl text-gray-800 font-bold">Settings</h1>
        <p className="mt-1 text-gray-500">
          Manage your accounts and preferences
        </p>
      </div>

      {/* Profile Settings */}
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
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            disabled={profileSaving}
            className="bg-blue-600 rounded-lg p-2 font-semibold text-lg text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {profileSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Change Password */}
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
            disabled={passwordSaving}
            className="bg-blue-600 rounded-lg p-2 font-semibold text-lg text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {passwordSaving ? "Updating..." : "Update New Password"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
