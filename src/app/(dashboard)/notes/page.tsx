// "use client";

// import { useEffect, useState } from "react";
// import Modal from "@/components/common/modal";
// import NoteList from "@/components/dashboard/notes/noteList";
// import NoteForm from "@/components/dashboard/notes/noteForm";
// import { getNotes, createNote } from "@/services/notes.service";
// import { createNotePayload, Note } from "@/types/task";

// export default function NotesPage() {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);

//   const fetchNotes = async () => {
//     try {
//       setLoading(true);
//       const res = await getNotes();
//       setNotes(res.data);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchNotes();
//   }, []);

//   const handleCreateNote = async (data: createNotePayload) => {
//     const res = await createNote(data);
//     setNotes((prev) => [res.data, ...prev]);
//     setIsOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50 px-6 py-6">
//       {/* Header */}
//       <div className="mb-6 flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">
//             Notes
//           </h1>
//           <p className="text-sm text-gray-500">
//             Your personal notes and ideas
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
//           + Add Note
//         </button>
//       </div>

//       {/* Content */}
//       <div className="rounded-xl bg-white p-4 shadow-sm">
//         {loading && (
//           <p className="text-sm text-gray-500">
//             Loading notes...
//           </p>
//         )}

//         {!loading && <NoteList notes={notes} />}
//       </div>

//       {/* Create Note Modal */}
//       {isOpen && (
//         <Modal
//           isOpen={isOpen}
//           onClose={() => setIsOpen(false)}
//           title="Create Note"
//         >
//           <NoteForm onSubmit={handleCreateNote} />
//         </Modal>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/common/modal";
import NoteList from "@/components/dashboard/notes/noteList";
import NoteForm from "@/components/dashboard/notes/noteForm";
import { getNotes, createNote } from "@/services/notes.service";
import { createNotePayload, Note } from "@/types/task";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await getNotes({ type: "personal" });
      setNotes(res.data);
    } catch (error) {
      console.log(error, "Error while fetching notes");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreateNote = async (data: createNotePayload) => {
    try {
      const res = await createNote(data);
      setNotes((prev) => [res.data, ...prev]);
      setIsOpen(false);
      toast.success("Note created successfully");
    } catch (error) {
      console.log(error, "Error while creating note");
      toast.error(typeof error === "string" ? error : "Failed to update note");
    }
  };

  return (
    <div className="min-h-screen pb-20 pt-32 bg-linear-to-br from-slate-50 via-emerald-50/30 to-teal-50/20 px-10 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notes</h1>
          <p className="text-sm text-slate-600">
            Capture ideas — we’ll keep them safe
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
          New Note
        </button>
      </div>

      {/* Content */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm">
        {loading && (
          <p className="p-6 text-sm text-slate-500">Loading notes…</p>
        )}

        {!loading && <NoteList notes={notes} />}
      </div>

      {/* Create Note Modal */}
      {isOpen && (
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Create Note"
        >
          <NoteForm onSubmit={handleCreateNote} />
        </Modal>
      )}
    </div>
  );
}
