"use client";

import { useParams, useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/store/hook";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil, Trash2, ShieldCheck, Plus } from "lucide-react";

import { useEffect, useState } from "react";
import ConfirmDialog from "@/components/common/confirmDailog";
import { deleteTaskThunk, updateTaskThunk } from "@/slices/taskSlice";
import Modal from "@/components/common/modal";
import { createNotePayload, Note, Task, UpdateTaskPayload } from "@/types/task";
import { createNote, getNotes } from "@/services/notes.service";
import NoteForm from "@/components/dashboard/notes/noteForm";
import NoteList from "@/components/dashboard/notes/noteList";
import { getTask } from "@/services/tasks.service";
import parse from "html-react-parser";
import TaskForm from "@/components/dashboard/tasks/taskForm";
import { toast } from "sonner";
const statusStyle: Record<
  Task["status"],
  { label: string; className: string }
> = {
  todo: {
    label: "To Do",
    className: "bg-slate-100 text-slate-600",
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-amber-100 text-amber-700",
  },
  done: {
    label: "Completed",
    className: "bg-emerald-100 text-emerald-700",
  },
};

export default function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const taskFromStore = useAppSelector((state) =>
    state.task.taskList.find((t) => t._id === taskId)
  );

  const [taskData, setTaskData] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isNoteOpen, setIsNoteOpen] = useState(false);

  useEffect(() => {
    if (!taskId) return;

    if (taskFromStore) {
      setTaskData(taskFromStore);
      setLoading(false);
    } else {
      getTask(taskId)
        .then((res) => setTaskData(res.data))
        .finally(() => setLoading(false));
    }
  }, [taskId, taskFromStore]);

  useEffect(() => {
    if (taskId) {
      getNotes({ taskId }).then((res) => setNotes(res.data));
    }
  }, [taskId]);

  const handleNoteSubmit = async (data: createNotePayload) => {
    try {
      const res = await createNote({ ...data, taskId });
      setNotes((prev) => [res.data, ...prev]);
      setIsNoteOpen(false);
    } catch (error) {
      console.log(error, "Error while creating note");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };
  const handleEditTask = async (data: UpdateTaskPayload) => {
    try {
      await dispatch(updateTaskThunk({ ...data, taskId: taskId })).unwrap();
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
      await dispatch(deleteTaskThunk(taskId)).unwrap();
      toast.success("Task deleted successfully");
      router.push("/tasks");
    } catch (error) {
      console.log(error, "Error while deleting task");
      // toast.error(error.apiError.message || "Failed to delete task");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        Loading task…
      </div>
    );
  }

  if (!taskData) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        Task not found
      </div>
    );
  }

  const status = statusStyle[taskData.status];

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-10 py-6 ">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to tasks
      </button>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-slate-900">
            {taskData.title}
          </h1>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
            >
              {status.label}
            </span>

            {/* <span className="flex items-center gap-1 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Draft protected
            </span> */}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditOpen(true)}
          >
            <Pencil className="mr-1 h-4 w-4" />
            Edit
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 className="mr-1 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      {/* Description */}
      <div
        className="
          mb-10
          rounded-2xl bg-white
          p-6
          shadow-[0_8px_30px_rgba(0,0,0,0.04)]
        "
      >
        <h2 className="mb-2 text-sm font-semibold text-slate-700">
          Description
        </h2>

        <div className="text-sm leading-relaxed text-slate-600">
          {parse(taskData.content) || (
            <span className="italic text-slate-400">
              No description added yet
            </span>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-700">Notes</h2>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsNoteOpen(true)}
            className="flex items-center gap-1"
          >
            <Plus className="h-4 w-4" />
            Add Note
          </Button>
        </div>

        <div
          className="
            rounded-2xl bg-white
            p-6
            shadow-[0_8px_30px_rgba(0,0,0,0.04)]
          "
        >
          {notes.length === 0 ? (
            <div className="text-center text-sm text-slate-400">
              No notes yet — your drafts will auto-save ✨
            </div>
          ) : (
            <NoteList notes={notes} />
          )}
        </div>
      </div>

      {/* Delete Task */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="Delete Task"
        description={`Are you sure you want to delete "${taskData.title}"?`}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={() => {
          handleDeleteTask();
          router.push("/tasks");
        }}
      />

      {isEditOpen && (
        <Modal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          title="Edit Task"
        >
          <TaskForm initialData={taskData} onSubmit={handleEditTask} />
        </Modal>
      )}

      {/* Add Note */}
      {isNoteOpen && (
        <Modal
          isOpen={isNoteOpen}
          onClose={() => setIsNoteOpen(false)}
          title="Add Note"
        >
          <NoteForm onSubmit={handleNoteSubmit} />
        </Modal>
      )}
    </div>
  );
}
