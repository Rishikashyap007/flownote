// "use client";

// import Modal from "@/components/common/modal";
// import TaskForm from "@/components/dashboard/tasks/taskForm";
// import TaskList from "@/components/dashboard/tasks/taskList";
// import { createTaskThunk, getTasksThunk } from "@/slices/taskSlice";
// import { useAppDispatch, useAppSelector } from "@/store/hook";
// import { CreateTaskPayload } from "@/types/task";
// import { useEffect, useState } from "react";

// export default function TasksPage() {
//   const dispatch = useAppDispatch();
//   const { taskList, loading, error } = useAppSelector(
//     (state) => state.task
//   );

//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     dispatch(getTasksThunk());
//   }, [dispatch]);

//   const onTaskSubmit = async (data: CreateTaskPayload) => {
//     const res = await dispatch(createTaskThunk(data));
//     if (res.meta.requestStatus === "fulfilled") {
//       setIsOpen(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50 px-6 py-6">
//       {/* Header */}
//       <div className="mb-6 flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">
//             Tasks
//           </h1>
//           <p className="text-sm text-gray-500">
//             Manage your tasks efficiently
//           </p>
//         </div>

//         <button
//           className="
//             rounded-lg bg-blue-600 px-4 py-2
//             text-sm font-medium text-white
//             shadow-sm transition hover:bg-blue-700
//           "
//           onClick={() => setIsOpen(true)}
//         >
//           + Add Task
//         </button>
//       </div>

//       {/* Content */}
//       <div className="rounded-xl bg-white p-4 shadow-sm">
//         {loading && (
//           <p className="text-sm text-gray-500">
//             Loading tasks...
//           </p>
//         )}

//         {error && (
//           <p className="text-sm text-red-500">{error}</p>
//         )}

//         {!loading && !error && (
//           <TaskList taskList={taskList} />
//         )}
//       </div>

//       {/* Create Task Modal */}
//       {isOpen && (
//         <Modal
//           isOpen={isOpen}
//           onClose={() => setIsOpen(false)}
//           title="Create Task"
//         >
//           <TaskForm onSubmit={onTaskSubmit} />
//         </Modal>
//       )}
//     </div>
//   );
// }

"use client";

import Modal from "@/components/common/modal";
import TaskForm from "@/components/dashboard/tasks/taskForm";
import TaskList from "@/components/dashboard/tasks/taskList";
import { createTaskThunk, getTasksThunk } from "@/slices/taskSlice";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { CreateTaskPayload } from "@/types/task";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function TasksPage() {
  const dispatch = useAppDispatch();
  const { taskList, loading } = useAppSelector((state) => state.task);

  const [isOpen, setIsOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      await dispatch(getTasksThunk()).unwrap();
      toast.success("Tasks Loaded SuccessFully!");
    } catch (error) {
      console.log(error, "error in taks ");
      // toast.error(error.apiError.message || "failed to load tasks");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [dispatch]);

  const onTaskSubmit = async (data: CreateTaskPayload) => {
    try {
      await dispatch(createTaskThunk(data)).unwrap();

      setIsOpen(false);
      toast.success("Task created successfully!");
    } catch (error) {
      // toast.error(err.apiError.message || "failed to create task");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  // console.log(taskList,"mmmmm");
  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/20 px-10 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="text-sm text-slate-600">
            Organize, track and complete your work
          </p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="
            inline-flex items-center gap-2
            rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600
            px-4 py-2 text-sm font-semibold text-white
            shadow-md transition hover:from-emerald-700 hover:to-teal-700
          "
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* Content */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm">
        {loading && (
          <p className="p-6 text-sm text-slate-500">Loading tasks...</p>
        )}

        {/* {error && (
          <p className="p-6 text-sm text-red-500">{error}</p>
        )} */}

        {!loading && <TaskList taskList={taskList} />}
      </div>

      {/* Create Task Modal */}
      {isOpen && (
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Create Task"
        >
          <TaskForm onSubmit={onTaskSubmit} />
        </Modal>
      )}
    </div>
  );
}
