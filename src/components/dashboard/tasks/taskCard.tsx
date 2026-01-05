"use client";

import Modal from "@/components/common/modal";
import { Task, UpdateTaskPayload } from "@/types/task";
import { useRouter } from "next/navigation";
import { useState } from "react";
import TaskForm from "./taskForm";
import { useAppDispatch } from "@/store/hook";
import { deleteTaskThunk, updateTaskThunk } from "@/slices/taskSlice";
import ConfirmDialog from "@/components/common/confirmDailog";
import { Edit3, Trash2, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import parse from "html-react-parser";
import { toast } from "sonner";
interface TaskCardProps {
  task: Task;
}

const statusMeta: Record<
  Task["status"],
  {
    label: string;
    accent: string;
    badge: string;
    icon: React.ReactNode;
    borderHover: string;
  }
> = {
  todo: {
    label: "To Do",
    accent: "bg-gradient-to-b from-slate-400 to-slate-500",
    badge: "bg-slate-50 text-slate-700 border border-slate-200",
    icon: <AlertCircle className="w-3.5 h-3.5" />,
    borderHover: "hover:border-slate-300",
  },
  "in-progress": {
    label: "In Progress",
    accent: "bg-gradient-to-b from-amber-400 to-amber-500",
    badge: "bg-amber-50 text-amber-700 border border-amber-200",
    icon: <Clock className="w-3.5 h-3.5" />,
    borderHover: "hover:border-amber-300",
  },
  done: {
    label: "Completed",
    accent: "bg-gradient-to-b from-emerald-500 to-emerald-600",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    borderHover: "hover:border-emerald-300",
  },
};

const TaskCard = ({ task }: TaskCardProps) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  // const handleEditTask = async (data: UpdateTaskPayload) => {
  //   await dispatch(updateTaskThunk({ ...data, taskId: task._id }));
  //   setIsEditOpen(false);
  // };

  // const handleDeleteTask = async () => {
  //   await dispatch(deleteTaskThunk(task._id));
  //   setIsDeleteOpen(false);
  // };
  const handleEditTask = async (data: UpdateTaskPayload) => {
    try {
      await dispatch(updateTaskThunk({ ...data, taskId: task._id })).unwrap();
      setIsEditOpen(false);
      toast.success("Task updated successfully");
    } catch (error) {
      console.log(error, "Error while updating task");
      // toast.error(error.apiError.message || "Failed to update task");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  const handleDeleteTask = async () => {
    try {
      await dispatch(deleteTaskThunk(task._id)).unwrap();
      toast.success("Task deleted successfully");
      router.push("/tasks");
    } catch (error) {
      console.log(error, "Error while deleting task");
      // toast.error((erro.message || "Failed to delete task");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  const meta = statusMeta[task.status];

  return (
    <>
      <div
        onClick={() => router.push(`/tasks/${task._id}`)}
        className={`
          group relative cursor-pointer
          rounded-xl bg-white
          p-6
          border border-slate-200
          shadow-sm
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-lg
          ${meta.borderHover}
          overflow-hidden
        `}
      >
        {/* Gradient Accent Bar */}
        <div className={`absolute left-0 top-0 h-full w-1 ${meta.accent}`} />

        {/* Header with Status Badge and Actions */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`
              inline-flex items-center space-x-1.5
              rounded-full px-3 py-1.5 
              text-xs font-semibold
              ${meta.badge}
            `}
          >
            {meta.icon}
            <span>{meta.label}</span>
          </span>

          {/* Action Buttons */}
          <div className="flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditOpen(true);
              }}
              className="rounded-lg p-2 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
              aria-label="Edit task"
            >
              <Edit3 className="h-4 w-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsDeleteOpen(true);
              }}
              className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
              aria-label="Delete task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Task Title */}
        <h3 className="mb-2 text-lg font-semibold leading-snug text-slate-900 line-clamp-2">
          {task.title}
        </h3>

        {/* Task Description */}
        {task.content ? (
          <div className="line-clamp-2 text-sm text-slate-600 leading-relaxed">
            {parse(task.content)}
          </div>
        ) : (
          <p className="text-sm italic text-slate-400">No description added</p>
        )}
        {/* Hover Effect Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600/0 to-teal-600/0 group-hover:from-emerald-600/3 group-hover:to-teal-600/3 transition-all duration-300 pointer-events-none rounded-xl" />
      </div>

      {/* Delete Confirmation Dialog */}
      {isDeleteOpen && (
        <ConfirmDialog
          isOpen={isDeleteOpen}
          title="Delete Task"
          description="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={handleDeleteTask}
          onCancel={() => setIsDeleteOpen(false)}
        />
      )}

      {/* Edit Modal */}
      {isEditOpen && (
        <Modal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          title="Edit Task"
        >
          <TaskForm initialData={task} onSubmit={handleEditTask} />
        </Modal>
      )}
    </>
  );
};

export default TaskCard;
