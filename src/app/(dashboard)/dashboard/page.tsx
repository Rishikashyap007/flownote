"use client";

import ProductivityCard from "@/components/dashboard/home/productivityCard";
import RecentNotes from "@/components/dashboard/home/recentNotes";
import StatsCard from "@/components/dashboard/home/statsCard";
import TaskSection from "@/components/dashboard/home/taskSection";
import { getUserStats } from "@/services/dashboard.service";
import { useAppSelector } from "@/store/hook";
import { UserStats } from "@/types/user";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [userStats, setUserStats] = useState<UserStats>({} as UserStats);
  const { taskList } = useAppSelector((state) => state.task);
  useEffect(() => {
    getUserStats().then((res) => setUserStats(res.data));
  }, [taskList]);
  return (
    <div className=" pt-32 pb-20 mx-auto bg-linear-to-br from-slate-50 via-emerald-50/30 to-teal-50/20 px-10">
      {/* Header */}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back 👋</h1>
        <p className="text-sm text-slate-600">
          Here’s a quick overview of your work
        </p>
      </div>

      {/* Stats */}
      <div className=" mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Tasks" value={userStats.tasksCount} />
        <StatsCard
          title="Completed"
          value={userStats.completedTaskCount}
          accent="emerald"
        />
        <StatsCard
          title="Pending"
          value={userStats.pendingTaskCount}
          accent="amber"
        />
        <StatsCard title="Notes" value={userStats.notesCount} />
      </div>

      {/* Main Grid */}
      <div className=" grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <TaskSection />
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          <RecentNotes />
          {/* <ProductivityCard /> */}
        </div>
      </div>
    </div>
  );
}
