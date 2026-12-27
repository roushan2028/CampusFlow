import React, { useContext, useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { SocketContext } from "../../context/SocketProvider";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Navbar() {
  const navigate = useNavigate();

  const [unreadCount, setUnreadCound] = useState(0);
  const [logout, setLogout] = useState(false);
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (notification) => {
      console.log("New Notification received ", notification);

      if (!notification.isRead) {
        setUnreadCound((prevCount) => prevCount + 1);
      }
    };

    socket.on("new-notification", handleNewNotification);

    return () => {
      socket.off("new-notification", handleNewNotification);
    };
  }, [socket]);

  useEffect(() => {
    const fetchUnreadNotification = async () => {
      try {
        const response = await api("/notification/unread");

        setUnreadCound(response.data.unreadCount);
      } catch (e) {
        console.error("Error fetching unread count:", e.message);
      }
    };

    fetchUnreadNotification();
  }, []);

  const handleLogout = async (req, res) => {
    try {
      setLogout(true);

      const response = await api.post("/auth/logout");

      toast.success(response.data.message);
      navigate("/login");
    } catch (e) {
      toast.error(error.response?.data?.message || "Logout failed");
    } finally {
      setLogout(false);
    }
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">CampusFlow</h2>

      <div className="flex items-center gap-4">
        <button className="relative flex items-center gap-2">
          <span onClick={() => navigate("/notification")}>Notification</span>

          {unreadCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </button>
        <button
          onClick={handleLogout}
          disabled={logout}
          className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600 disabled:opacity-50"
        >
          {logout ? "Logging out..." : "Logout"}
        </button>
      </div>
    </header>
  );
}
