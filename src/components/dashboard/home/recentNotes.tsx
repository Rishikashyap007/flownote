// "use client";
// import { getNotes } from "@/services/notes.service";
// import { Note } from "@/types/task";
// import { useEffect, useState } from "react";
// import NoteCard from "../notes/noteCard";
// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";

// export default function RecentNotes() {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const router = useRouter();
//   useEffect(() => {
//     getNotes().then((res) => setNotes(res.data));
//   }, []);
//   return (
//     <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
//       <div className="flex justify-between items-center">
//         <h2 className="mb-3 text-sm font-semibold text-slate-700">
//           Recent Notes
//         </h2>
//         <Button
//           variant="outline"
//           className="mb-3 float-right"
//           onClick={() => router.push("/notes")}
//         >
//           view notes
//         </Button>
//       </div>

//       {notes.length === 0 ? (
//         <p>no notes yet</p>
//       ) : (
//         <ul className="space-y-2 text-sm text-slate-600">
//           {notes.slice(0, 3).map((note, i) => (
//             <NoteCard key={i} note={note} />
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }


"use client";

import { getNotes } from "@/services/notes.service";
import { Note } from "@/types/task";
import { useEffect, useState } from "react";
import NoteCard from "../notes/noteCard";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function RecentNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const router = useRouter();

  useEffect(() => {
    getNotes({}).then((res) => setNotes(res.data));
  }, []);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700">
          Recent Notes
        </h2>

        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/notes")}
        >
          View all
        </Button>
      </div>

      {/* EMPTY STATE */}
      {notes.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl bg-slate-50 px-6 py-10 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            ✍️
          </div>

          <p className="mb-1 text-sm font-medium text-slate-800">
            No notes yet
          </p>

          <p className="mb-4 text-sm text-slate-500">
            Capture ideas, thoughts, or context for your tasks.
            <br />
            Your notes are auto-saved.
          </p>

          <Button
            size="sm"
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
            onClick={() => router.push("/notes")}
          >
            Create your first note
          </Button>
        </div>
      )}

      {/* NOTES LIST */}
      {notes.length > 0 && (
        <div className="space-y-3">
          {notes.slice(0, 3).map((note) => (
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
