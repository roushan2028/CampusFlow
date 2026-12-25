import React from "react";
import DashboardLayout from "../layout/DashboardLayout";
import StatCard from "../components/ui/StatCard";
import { Building2, CalendarCheck, AlertCircle, Bell } from "lucide-react";
import RecentBookings from "../components/ui/RecentBookings";
import RecentActivity from "../components/ui/RecentActivity";

export default function Dasboard() {
  const stats = [
    {
      title: "Total Resources",
      value: 24,
      description: "Available campus resources",
      icon: Building2,
    },
    {
      title: "My Booking",
      value: 12,
      description: "Current booking requests",
      icon: CalendarCheck,
    },
    {
      title: "Notification",
      value: 8,
      description: "Unread Notification",
      icon: Bell,
    },
  ];
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800">
        Welcome to CampusFlow
      </h1>
      <p className='className="text-slate-600 mt-2"'>
        Manage your campus activities from one place.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
        {stats.map((item) => {
          return (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              description={item.description}
              icon={item.icon}
            ></StatCard>
          );
        })}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <RecentBookings />
        <RecentActivity />
      </div>
    </DashboardLayout>
  );
}
