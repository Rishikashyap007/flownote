"use client";

import { useState } from "react";
import Modal from "@/components/common/modal";
import ConfirmDialog from "@/components/common/confirmDailog";
import NoteForm from "./noteForm";
import { deleteNote, getNotes, updateNote } from "@/services/notes.service";
import { Note, UpdateNotePayload } from "@/types/task";
import { Edit3, Trash2, FileText, Clock } from "lucide-react";
import parse from "html-react-parser";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
interface NoteCardProps {
  note: Note;
}

const NoteCard = ({ note }: NoteCardProps) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const router = useRouter();
  // const handleUpdateNote = async (data: UpdateNotePayload) => {
  //   await updateNote({ ...data, noteId: note._id });
  //   setIsEditOpen(false);
  // };

  // const handleDeleteNote = async () => {
  //   await deleteNote(note._id);
  //   setIsDeleteOpen(false);
  //   await getNotes({})
  // };

  const handleUpdateNote = async (data: UpdateNotePayload) => {
    try {
      await updateNote({ ...data, noteId: note._id });
      setIsEditOpen(false);
      toast.success("Note updated successfully");
      await getNotes({});
    } catch (error) {
      // toast.error(error.apiError.message || "failed to update note");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  const handleDeleteNote = async () => {
    try {
      await deleteNote(note._id);
      setIsDeleteOpen(false);
      await getNotes({});
      toast.success("Task deleted successfully");
    } catch (error) {
      // toast.error(error.apiError.message || "failed to delete note");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };
  // Format date if available
  const formatDate = (date: string | Date) => {
    if (!date) return null;
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <>
      <div
        onClick={() => router.push(`/notes/${note._id}`)}
        className="
          group relative
          rounded-xl bg-white
          p-6
          border border-slate-200
          shadow-sm
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-lg
          hover:border-emerald-300
          overflow-hidden
        "
      >
        {/* Gradient Accent Bar */}
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-600 to-teal-600" />

        {/* Top Badge - Optional */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-emerald-600">
            <FileText className="w-4 h-4" />
            <span className="text-xs font-medium">Note</span>
          </div>

          {/* Action Buttons - Visible on hover */}
          <div className="flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditOpen(true);
              }}
              className="rounded-lg p-2 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
              aria-label="Edit note"
            >
              <Edit3 className="h-4 w-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsDeleteOpen(true);
              }}
              className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-colors"
              aria-label="Delete note"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Note Content */}
        <div className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
          {/* <p className="line-clamp-6 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap"> */}
          {parse(note.content)}
          {/* </p> */}
        </div>

        {/* Footer with metadata */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {note.updatedAt
                ? `Updated ${formatDate(note.updatedAt)}`
                : "Auto-saved"}
            </span>
          </div>

          {/* Character count or word count */}
          {/* <span className="text-xs text-slate-400">
            {note.content.length} chars
          </span> */}
        </div>

        {/* Hover Effect Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/0 to-teal-600/0 group-hover:from-emerald-600/5 group-hover:to-teal-600/5 transition-all duration-300 pointer-events-none rounded-xl" />
      </div>

      {/* Edit Modal */}
      {isEditOpen && (
        <Modal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          title="Edit Note"
        >
          <NoteForm initialData={note} onSubmit={handleUpdateNote} />
        </Modal>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteOpen && (
        <ConfirmDialog
          isOpen={isDeleteOpen}
          title="Delete Note"
          description="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={handleDeleteNote}
          onCancel={() => setIsDeleteOpen(false)}
        />
      )}
    </>
  );
};

export default NoteCard;
