// // app/notes/[noteId]/page.tsx
// import parse from "html-react-parser";
// import { Badge } from "@/components/ui/badge";
// import { ArrowLeft } from "lucide-react";
// import Link from "next/link";

// interface Note {
//   _id: string;
//   content: string;
//   owner: string;
//   taskId?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// async function getNote(noteId: string): Promise<Note> {
//   const res = await fetch(
//     `${process.env.NEXT_PUBLIC_API_BASE_URL}/notes/${noteId}`,
//     {
//       cache: "no-store",
//       credentials: "include",
//     }
//   );

// //   if (!res.ok) {
// //     throw new Error("Failed to fetch note");
// //   }

//   const json = await res.json();
//   return json.data;
// }

// export default async function NoteDetailPage({
//   params,
// }: {
//   params: { noteId: string };
// }) {
//     const {noteId} = await params
//     console.log(noteId,"noreid");
//   const note = await getNote(noteId);

//   return (
//     <div className="mx-auto max-w-3xl px-6 py-8">
//       {/* Back */}
//       <Link
//         href="/notes"
//         className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
//       >
//         <ArrowLeft size={16} />
//         Back to notes
//       </Link>

//       {/* Header */}
//       <div className="mb-6 flex items-start justify-between">
//         <h1 className="text-xl font-semibold text-gray-900">
//           Note Details
//         </h1>

//         {/* {note.taskId && (
//           <Badge variant="outline">Task linked</Badge>
//         )} */}
//       </div>

//       {/* Content */}
//       <div className="rounded-xl border bg-white p-6 shadow-sm">
//         <div className="prose prose-sm max-w-none text-gray-700">
//           {parse(note.content)}
//         </div>
//       </div>

//       {/* Meta */}
//       <div className="mt-6 text-xs text-gray-400 space-y-1">
//         <p>
//           Created:{" "}
//           {new Date(note.createdAt).toLocaleString()}
//         </p>
//         <p>
//           Updated:{" "}
//           {new Date(note.updatedAt).toLocaleString()}
//         </p>

//         {note.taskId && (
//           <p>
//             Task ID:{" "}
//             <span className="font-medium text-gray-600">
//               {note.taskId}
//             </span>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import parse from "html-react-parser";
import Link from "next/link";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { deleteNote, getNoteById, updateNote } from "@/services/notes.service";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/common/confirmDailog";
import Modal from "@/components/common/modal";
import NoteForm from "@/components/dashboard/notes/noteForm";
import { UpdateNotePayload } from "@/types/task";
import { toast } from "sonner";

interface Note {
  _id: string;
  content: string;
  owner: string;
  taskId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function NoteDetailPage() {
  const { noteId } = useParams<{ noteId: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const router = useRouter();

  const handleUpdateNote = async (data: UpdateNotePayload) => {
    try {
      await updateNote({ ...data, noteId: noteId });
      setIsEditOpen(false);
      toast.success("Note updated successfully");
      await getNoteById(noteId);
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  const handleDeleteNote = async () => {
    try {
      await deleteNote(noteId);
      setIsDeleteOpen(false);
      await getNoteById(noteId);
      toast.success("Task deleted successfully");
    } catch (error) {
      toast.error(
    typeof error === "string"
      ? error
      : "Failed to update note"
  );
    }
  };

  useEffect(() => {
    if (!noteId) return;

    // setLoading(true);

    getNoteById(noteId)
      .then((res) => {
        setNote(res.data);
        setError(null);
      })
      .catch(() => {
        setError("Unable to load note");
        setNote(null);
      })
      .finally(() => {
        setLoading(false); // ✅ THIS WAS MISSING
      });
  }, [noteId]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-gray-500">
        Loading note...
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-red-500">
        {error ?? "Note not found"}
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-10 py-6 min-h-screen  ">
      {/* Back */}
      <Link
        href="/notes"
        className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft size={16} />
        Back to notes
      </Link>

      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Note Details</h1>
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

      {/* Content */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="prose prose-sm max-w-none text-gray-700">
          {parse(note.content)}
        </div>
      </div>

      {/* Meta */}
      <div className="mt-6 space-y-1 text-xs text-gray-400">
        <p>Created: {new Date(note.createdAt).toLocaleString()}</p>
        <p>Updated: {new Date(note.updatedAt).toLocaleString()}</p>

        {note.taskId && (
          <p>
            Task ID:{" "}
            <span className="font-medium text-gray-600">{note.taskId}</span>
          </p>
        )}
      </div>
      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="Delete Task"
        description={`Are you sure you want to delete this note?`}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={() => {
          handleDeleteNote();
          router.push("/notes");
        }}
      />

      {isEditOpen && (
        <Modal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          title="Edit Task"
        >
          <NoteForm initialData={note} onSubmit={handleUpdateNote} />
        </Modal>
      )}
    </div>
  );
}
