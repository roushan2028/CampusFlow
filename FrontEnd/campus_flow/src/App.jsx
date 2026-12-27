import { useState } from "react";
import "./App.css";
import Dasboard from "./pages/Dasboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Resources from "./pages/Resources";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Bookings from "./pages/Bookings";
import Issues from "./pages/Issues";
import Settings from "./pages/Settings";
import Notification from "./pages/Notification";
import { Toaster } from "react-hot-toast";
import SocketProvider from "./context/SocketProvider";
import NotificationProvider from "./context/NotificationProvider";
import AuthProvider from "./context/AuthContext";

function App() {
  return (
    <>
      {/* <SocketTest /> */}
      <Toaster position="top-right" />
      <BrowserRouter>
        <AuthProvider>
          <SocketProvider>
            <NotificationProvider>
              <Routes>
                <Route path="/dashboard" element={<Dasboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/issues" element={<Issues />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notification" element={<Notification />} />
              </Routes>
            </NotificationProvider>
          </SocketProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
