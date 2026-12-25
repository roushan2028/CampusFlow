import React, { createContext, useContext, useEffect, useState } from "react";

import { SocketContext } from "../context/SocketProvider.jsx";

import api from "../api/axiosInstance.js";
export const NotificationContext = createContext(null);

export default function NotificationProvider({ children }) {
  const socket = useContext(SocketContext);

  const [notifications, setNotification] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotification = async () => {
    try {
      const response = await api.get("/notification/getallnot");

      setNotification(response.data.notification || []);
    } catch (error) {
      console.error("Error fetching notifications:", error);

      setError(
        error.response?.data?.message || "Failed to fetch notifications",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotification();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notification/markasread/${id}`);

      setNotification((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, isRead: true } : true,
        ),
      );
    } catch (e) {
      setError(e.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch("/notification/markallread");

      setNotification((prev) =>
        prev.map((item) => ({ ...item, isRead: true })),
      );
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    }
  };

  const countUread = notifications.filter((item) => !item.isRead).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        loading,
        error,
        markAsRead,
        markAllAsRead,
        countUread,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
