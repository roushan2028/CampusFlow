import React, { useContext, useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { SocketContext } from "../../context/SocketProvider";

import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const [unreadCount, setUnreadCound] = useState(0);

  const socket = useContext(SocketContext);

  useEffect(()=> {
    if(!socket) return ;

    const handleNewNotification = (notification) =>{
      console.log("New Notification received ",notification);

      if(!notification.isRead){
        setUnreadCound((prevCount)=>prevCount+1);
      }

    }

    socket.on("new-notification",handleNewNotification);

    return () =>{
      socket.off("new-notification",handleNewNotification);
    }

  },[socket]);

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
  },[]);

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">CampusFlow</h2>

      <div className="flex items-center gap-4">
        <button className="relative flex items-center gap-2">
          <span onClick={() =>navigate("/notification")}>Notification</span>

          {unreadCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </button>
        <button>Profile</button>
      </div>
    </header>
  );
}
