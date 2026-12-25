import { useRef } from "react";
import { useEffect } from "react";
import { io } from "socket.io-client";

const SocketTest = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io("http://localhost:5001", { withCredentials: true,
    transports: ["websocket", "polling"] });

    socket.on("connect", () => {
      console.log("connected to the server", socket.id);
    });

    socket.on("server-response", (message) => {
      console.log(message);
    });

    socket.on("campus-announcement", (message) => {
      console.log(message);
    });

    socketRef.current = socket;

    socket.on("disconnect", () => {
      console.log("disconnected to the server");
    });

    socket.on("new-notification", (notification) => {
      console.log("New notification:", notification);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  const sendMessage = () => {
    socketRef.current.emit("send-announcement", "Campus closed tomorrow!");
  };

  return (
    <>
      <h2>SOCKET.IO connection test</h2>
      <button onClick={sendMessage}>Send Message</button>
    </>
  );
};

export default SocketTest;
