// "use client";

// import { Note } from "@/types/task";
// import NoteCard from "./noteCard";

// interface NoteListProps {
//   notes: Note[];
// }

// const NoteList = ({ notes }: NoteListProps) => {
//   if (!notes.length) {
//     // return (
//       <div className="flex items-center justify-center rounded-lg border border-dashed bg-gray-50 p-8 text-sm text-gray-500">
//         No notes yet. Add one to keep context 📝
//       </div>
//     );
//   }

//   return (
//     <div
//       className="
//         grid
//         grid-cols-1
//         gap-3
//         sm:grid-cols-2
//         lg:grid-cols-3
//       "
//     >
//       {notes.map((note) => (
//         <NoteCard key={note._id} note={note} />
//       ))}
//     </div>
//   );
// };

// export default NoteList;


"use client";

import { Note } from "@/types/task";
import NoteCard from "./noteCard";

interface NoteListProps {
  notes: Note[];
}

const NoteList = ({ notes }: NoteListProps) => {
  if (!notes.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-slate-50 p-12 text-center">
        <p className="text-sm font-medium text-slate-600">
          No notes yet
        </p>
        <p className="text-xs text-slate-400">
          Start writing — your drafts are auto-saved
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note._id} note={note} />
      ))}
    </div>
  );
};

export default NoteList;
