import React, { createContext, useContext, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout.jsx";
import api from "../api/axiosInstance.js";
import { useEffect } from "react";

import { NotificationContext } from "../context/NotificationProvider.jsx";

export default function Notification({ children }) {
  const {
    notifications,
    loading,
    error,
    countUread,
    markAsRead,
    markAllAsRead,
  } = useContext(NotificationContext);



  return (
    <DashboardLayout>
      <div>
        <h1 className="text-xl font-bold text-slate-800">Notifications</h1>
        <p className="mt-2 text-slate-600">
          Stay updated with your latest activities
        </p>
        <p className="mt-3 text-sm text-blue-700 font-medium">
          Unread Notifications: {countUread}
        </p>

        {loading && <p>Loading notifications...</p>}

        {!loading && error && <p className="text-red-600">{error}</p>}

        {!loading && !error && notifications.length === 0 && (
          <p>No notifications available.</p>
        )}

        {!loading && countUread > 0 && (
          <button
            onClick={markAllAsRead}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Mark All as Read
          </button>
        )}
        <div className="mt-4 space-y-4">
          {notifications.map((notification) => {
            return (
              <div
                key={notification._id}
                className={`rounded-lg border p-4 transition-all ${notification.isRead ? "bg-white border-gray-400" : "bg-blue-50 border-blue-200"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg ">
                    {notification.title}
                  </h3>

                  {!notification.isRead && (
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {notification.message}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {new Date(notification.createdAt).toLocaleString()}
                </p>

                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification._id)}
                    className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
