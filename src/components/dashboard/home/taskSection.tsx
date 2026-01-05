"use client";

import { getTasksThunk } from "@/slices/taskSlice";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { Task } from "@/types/task";
import { useEffect, useState } from "react";
import TaskCard from "../tasks/taskCard";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

// export default function TaskSection() {
//   const dispatch = useAppDispatch();
//   const { taskList, loading, error } = useAppSelector((state) => state.task);
//   const router = useRouter();
//   //   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     dispatch(getTasksThunk());
//   }, [dispatch]);

//   //   console.log(taskList,"...");

//   return (
//     <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
//       <div className="flex justify-between items-center">
//         <h2 className="mb-4 text-lg font-semibold text-slate-900">
//           Tasks Overview
//         </h2>
//         <Button
//           variant="outline"
//           size="sm"
//           className="mb-4 float-right"
//           onClick={() => router.push("/tasks")}
//         >
//           view Tasks
//         </Button>
//       </div>

//       {taskList.length === 0 ? (
//         <p className="text-sm text-gray-500">No tasks available create now</p>
//       ) : (
//         <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
//           {/* To Do */}
//           <TaskColumn
//             title="To Do"
//             items={taskList.filter((task) => task.status === "todo")}
//           />

//           {/* In Progress */}
//           <TaskColumn
//             title="In Progress"
//             items={taskList.filter((task) => task.status === "in-progress")}
//             accent="amber"
//           />

//           {/* Done */}
//           <TaskColumn
//             title="Completed"
//             items={taskList.filter((task) => task.status === "done")}
//             accent="emerald"
//           />
//         </div>
//       )}
//     </div>
//   );
// }
export default function TaskSection() {
  const dispatch = useAppDispatch();
  const { taskList, loading } = useAppSelector((state) => state.task);
  const router = useRouter();

  useEffect(() => {
    dispatch(getTasksThunk());
  }, [dispatch]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Tasks Overview
        </h2>

        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/tasks")}
        >
          View all
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-sm text-slate-500">
          Loading your tasks…
        </p>
      )}

      {/* FIRST TIME EMPTY STATE */}
      {!loading && taskList.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl bg-slate-50 px-6 py-12 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            ✓
          </div>

          <h3 className="mb-1 text-sm font-semibold text-slate-800">
            No tasks yet
          </h3>

          <p className="mb-5 max-w-xs text-sm text-slate-500">
            Start by creating your first task.  
            We’ll help you track progress and keep drafts safe.
          </p>

          <Button
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
            onClick={() => router.push("/tasks")}
          >
            Create your first task
          </Button>
        </div>
      )}

      {/* TASKS AVAILABLE */}
      {!loading && taskList.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <TaskColumn
            title="To Do"
            items={taskList.filter((t) => t.status === "todo")}
          />

          <TaskColumn
            title="In Progress"
            items={taskList.filter((t) => t.status === "in-progress")}
            accent="amber"
          />

          <TaskColumn
            title="Completed"
            items={taskList.filter((t) => t.status === "done")}
            accent="emerald"
          />
        </div>
      )}
    </div>
  );
}

// function TaskColumn({
//   title,
//   items,
//   accent,
// }: {
//   title: string;
//   items: Task[];
//   accent?: "emerald" | "amber";
// }) {
//   return (
//     <div className="border-2 border-slate-200 rounded-xl p-2">
//       <h3 className="mb-2 text-lg font-semibold uppercase text-slate-900">
//         {title}
//       </h3>

//       <ul className="space-y-2">
//         {items.length === 0 ? (
//           <p className="text-sm text-slate-500">No tasks</p>
//         ) : (
//           items.slice(0, 3).map((task, i) => <TaskCard key={i} task={task} />)
//         )}
//       </ul>
//     </div>
//   );
// }

function TaskColumn({
  title,
  items,
  accent,
}: {
  title: string;
  items: Task[];
  accent?: "emerald" | "amber";
}) {
  const accentText =
    accent === "emerald"
      ? "text-emerald-700"
      : accent === "amber"
      ? "text-amber-700"
      : "text-slate-700";

  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <h3
        className={`mb-3 text-xs font-semibold uppercase tracking-wide ${accentText}`}
      >
        {title}
      </h3>

      {items.length === 0 ? (
        <p className="text-xs text-slate-400">
          Nothing here yet
        </p>
      ) : (
        <div className="space-y-2">
          {items.slice(0, 2).map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
